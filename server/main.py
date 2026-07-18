from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import httpx
import os

load_dotenv()

app = FastAPI(title="Kamino API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

CTA_BUS_KEY   = os.getenv("CTA_BUS_KEY", "YOUR_CTA_BUS_KEY")
CTA_TRAIN_KEY = os.getenv("CTA_TRAIN_KEY", "YOUR_CTA_TRAIN_KEY")


@app.get("/")
def root():
    return {"status": "Kamino API is running"}


@app.get("/api/cta/buses")
async def get_buses(stopId: str):
    """Real-time bus arrivals for a given stop ID."""
    async with httpx.AsyncClient() as client:
        res = await client.get(
            "http://www.ctabustracker.com/bustime/api/v2/getpredictions",
            params={"key": CTA_BUS_KEY, "stpid": stopId, "format": "json"},
        )
    return res.json()


@app.get("/api/cta/trains")
async def get_trains(mapid: str):
    """Real-time train arrivals for a given map ID (station)."""
    async with httpx.AsyncClient() as client:
        res = await client.get(
            "https://lapi.transitchicago.com/api/1.0/ttarrivals.aspx",
            params={"key": CTA_TRAIN_KEY, "mapid": mapid, "outputType": "JSON"},
        )
    return res.json()


@app.get("/api/weather")
async def get_weather():
    """Chicago weather via Open-Meteo — no key required."""
    async with httpx.AsyncClient() as client:
        res = await client.get(
            "https://api.open-meteo.com/v1/forecast",
            params={
                "latitude": 41.8827,
                "longitude": -87.6233,
                "hourly": "precipitation_probability,temperature_2m",
                "forecast_days": 1,
                "timezone": "America/Chicago",
            },
        )
    data = res.json()
    # Return just the next 3 hours for the banner
    hourly = data.get("hourly", {})
    return {
        "rain_probability": hourly.get("precipitation_probability", [0])[0],
        "temperature":      hourly.get("temperature_2m", [None])[0],
    }


class RouteRequest(BaseModel):
    origin: str
    destination: str
    preferences: dict  # { mode, urgency, group, accessibility }


NOMINATIM_URL = "https://nominatim.openstreetmap.org/search"
OSRM_URL = "http://router.project-osrm.org/route/v1"

# OSRM's public demo server only hosts car/bike/foot profiles -- there's no
# real transit profile, so "transit"/"mixed" preferences fall back to a
# walking route until CTA-aware multimodal routing is built.
MODE_TO_OSRM_PROFILE = {
    "walk": "foot",
    "cycling": "bike",
    "mixed": "foot",
    "transit": "foot",
}

CHICAGO_LOOP = (41.8781, -87.6298)  # fallback center for unresolvable "Current location"

# router.project-osrm.org's public demo instance only actually serves
# car-speed routing -- foot/bike profiles return the identical distance AND
# duration as driving, regardless of the profile requested in the URL.
# The route geometry/distance (real streets, real OSM data) is still
# trustworthy; only the duration is wrong, so we recompute it ourselves
# from a standard pace instead of trusting OSRM's number.
MODE_SPEED_METERS_PER_SEC = {
    "foot": 1.4,   # ~3.1 mph average walking pace
    "bike": 5.36,  # ~12 mph average city cycling pace
}


async def geocode(client: httpx.AsyncClient, query: str) -> tuple[float, float] | None:
    """OSM Nominatim geocoding -- free, no key, rate-limited to ~1 req/sec."""
    if not query or query.strip().lower() == "current location":
        return None
    res = await client.get(
        NOMINATIM_URL,
        params={"q": f"{query}, Chicago, IL", "format": "json", "limit": 1},
        headers={"User-Agent": "kamino-hackathon-app"},
    )
    results = res.json()
    if not results:
        return None
    return float(results[0]["lat"]), float(results[0]["lon"])


@app.post("/api/route")
async def get_route(body: RouteRequest):
    """
    Geocodes origin/destination via OSM Nominatim, then computes a real
    street-level route via the public OSRM demo server (routing engine
    built on OSM data, no API key required).
    """
    profile = MODE_TO_OSRM_PROFILE.get(body.preferences.get("mode", "mixed"), "foot")

    async with httpx.AsyncClient(timeout=10) as client:
        origin_coords = await geocode(client, body.origin) or CHICAGO_LOOP
        dest_coords = await geocode(client, body.destination)

        if dest_coords is None:
            raise HTTPException(status_code=422, detail=f"Could not geocode destination: {body.destination!r}")

        lat1, lon1 = origin_coords
        lat2, lon2 = dest_coords

        route_res = await client.get(
            f"{OSRM_URL}/{profile}/{lon1},{lat1};{lon2},{lat2}",
            params={"overview": "full", "geometries": "geojson"},
        )
        route_data = route_res.json()

    if route_data.get("code") != "Ok":
        raise HTTPException(status_code=502, detail=f"OSRM routing failed: {route_data.get('message', route_data.get('code'))}")

    leg = route_data["routes"][0]
    distance_meters = leg["distance"]
    speed = MODE_SPEED_METERS_PER_SEC.get(profile, MODE_SPEED_METERS_PER_SEC["foot"])

    return {
        "distance_meters": distance_meters,
        "duration_seconds": distance_meters / speed,
        "geometry": leg["geometry"],  # GeoJSON LineString -- ready to draw on RouteMap
        "origin": {"lat": origin_coords[0], "lng": origin_coords[1]},
        "destination": {"lat": dest_coords[0], "lng": dest_coords[1]},
        "profile": profile,
    }
