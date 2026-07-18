// Mock weather banner — connect to /api/weather when backend is ready
export default function WeatherBanner() {
  return (
    <div className="bg-[#4A9EFF15] border border-[#4A9EFF30] rounded-xl px-4 py-3 flex items-center gap-3">
      <span className="text-xl">🌧️</span>
      <div>
        <span className="text-sm text-[#4A9EFF] font-semibold">Light rain expected</span>
        <span className="text-xs text-[#8888A0] ml-2">Transit-heavy route recommended</span>
      </div>
    </div>
  )
}
