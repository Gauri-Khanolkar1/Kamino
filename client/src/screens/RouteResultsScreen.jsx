import { mockRoutes } from '../data/mockRoutes'
import RouteCard from '../components/RouteCard'
import WeatherBanner from '../components/WeatherBanner'
import BottomNav from '../components/BottomNav'

const MODE_LABEL = {
  walk: 'Walk-heavy',
  transit: 'Transit-heavy',
  mixed: 'Mixed',
  cycling: 'Cycling',
}

export default function RouteResultsScreen({ preferences, routeInput, onBack, onSelectRoute }) {
  const from = routeInput.from || 'Current location'
  const to   = routeInput.to   || 'Destination'

  return (
    <div className="flex flex-col min-h-screen">

      {/* Map placeholder — top 45% */}
      <div className="relative bg-[#1C1C24] flex-shrink-0" style={{ height: '45vh' }}>
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(#8888A0 1px, transparent 1px), linear-gradient(90deg, #8888A0 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        {/* Route SVG */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 390 300"
          preserveAspectRatio="none"
        >
          {/* Origin dot */}
          <circle cx="90" cy="70" r="10" fill="#4A9EFF" opacity="0.3" />
          <circle cx="90" cy="70" r="6"  fill="#4A9EFF" />
          <circle cx="90" cy="70" r="3"  fill="#0F0F14" />
          {/* Route line */}
          <path
            d="M90 70 C140 120 240 180 300 230"
            stroke="#F5A623"
            strokeWidth="2.5"
            strokeDasharray="7 4"
            fill="none"
            opacity="0.8"
          />
          {/* Destination dot */}
          <circle cx="300" cy="230" r="10" fill="#F5A623" opacity="0.3" />
          <circle cx="300" cy="230" r="6"  fill="#F5A623" />
          <circle cx="300" cy="230" r="3"  fill="#0F0F14" />
        </svg>

        {/* Top bar overlay */}
        <div className="absolute top-0 left-0 right-0 px-5 pt-10 pb-6 bg-gradient-to-b from-[#0F0F14ee] via-[#0F0F1488] to-transparent">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="text-[#8888A0] hover:text-[#F2F2F5] transition-colors text-xl w-8 h-8 flex items-center justify-center"
            >
              ←
            </button>
            <div>
              <p className="text-xs text-[#8888A0] truncate max-w-[280px]">
                {from} → {to}
              </p>
              <p className="text-xs text-[#F5A623] mono font-medium">
                {MODE_LABEL[preferences.mode]} · {preferences.urgency}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom label */}
        <div className="absolute bottom-3 left-0 right-0 flex justify-center">
          <span className="text-xs text-[#8888A0] bg-[#0F0F14cc] px-3 py-1 rounded-full mono">
            Live map · Mapbox integration
          </span>
        </div>
      </div>

      {/* Route cards */}
      <div className="flex-1 overflow-y-auto pb-24 px-4 pt-4">
        <WeatherBanner />
        <div className="flex flex-col gap-3 mt-3">
          {mockRoutes.map((route) => (
            <RouteCard
              key={route.id}
              route={route}
              onClick={() => onSelectRoute(route)}
            />
          ))}
        </div>
      </div>

      <BottomNav active="home" />
    </div>
  )
}
