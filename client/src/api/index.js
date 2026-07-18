const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

// TODO: wire up when backend is running

export async function fetchRoutes({ origin, destination, preferences }) {
  // Placeholder — returns mock data until backend is ready
  const { mockRoutes } = await import('../data/mockRoutes.js')
  return mockRoutes
}

export async function fetchBusArrivals(stopId) {
  const res = await fetch(`${BASE_URL}/api/cta/buses?stopId=${stopId}`)
  return res.json()
}

export async function fetchTrainArrivals(mapid) {
  const res = await fetch(`${BASE_URL}/api/cta/trains?mapid=${mapid}`)
  return res.json()
}

export async function fetchWeather() {
  const res = await fetch(`${BASE_URL}/api/weather`)
  return res.json()
}
