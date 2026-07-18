# Kamino — Chicago Smart Route Planner

Context-aware route planning for Chicago commuters.

## Project Structure
```
kamino/
├── client/    ← React + Vite + Tailwind (deploy to Vercel)
└── server/    ← Python FastAPI (deploy to Render.com)
```

## Frontend Setup
```bash
cd client
npm install
npm run dev
```
Open http://localhost:5173

## Backend Setup
```bash
cd server
pip install -r requirements.txt
uvicorn main:app --reload
```

## Deploy
- **Frontend → Vercel**: Connect GitHub repo, set root directory to `/client`
- **Backend → Render.com**: Connect GitHub repo, set root directory to `/server`

## APIs needed
- [CTA Bus Tracker](https://www.transitchicago.com/developers/bustracker.aspx) — free, register for key
- [CTA Train Tracker](https://www.transitchicago.com/developers/ttdocs/) — free, same account
- [Mapbox](https://account.mapbox.com) — free tier, 50k map loads/month
- Open-Meteo — no key needed
