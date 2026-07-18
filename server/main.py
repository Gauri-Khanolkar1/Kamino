from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import httpx
import os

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


@app.post("/api/route")
async def get_route(body: RouteRequest):
    """
    TODO: Implement preference-based route ranking using Mapbox Directions API.
    Returns mock data until fully implemented.
    """
    return {
        "message": "Route endpoint — connect Mapbox Directions API here",
        "received": body.dict(),
    }
