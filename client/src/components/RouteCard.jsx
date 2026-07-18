const modeIcon = { walk: '🚶', bus: '🚌', train: '🚇', cycling: '🚲' }

export default function RouteCard({ route, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-[#1C1C24] rounded-2xl p-4 text-left border border-[#ffffff08] hover:border-[#F5A62350] active:scale-[0.99] transition-all"
    >
      {/* Time + Tag */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-2xl font-bold text-[#F2F2F5]">{route.totalTime}</span>
        <span
          className={`text-xs font-bold px-3 py-1 rounded-full ${
            route.tagColor === 'amber'
              ? 'bg-[#F5A62322] text-[#F5A623]'
              : route.tagColor === 'blue'
              ? 'bg-[#4A9EFF22] text-[#4A9EFF]'
              : 'bg-[#ffffff10] text-[#8888A0]'
          }`}
        >
          {route.tag}
        </span>
      </div>

      {/* Mode sequence */}
      <div className="flex items-center gap-1 mb-3 flex-wrap">
        {route.steps.map((step, i) => (
          <span key={i} className="flex items-center gap-1">
            <span className="text-base">{modeIcon[step.type]}</span>
            <span className="text-xs text-[#8888A0] mono">{step.duration}</span>
            {i < route.steps.length - 1 && (
              <span className="text-[#ffffff20] mx-1">·</span>
            )}
          </span>
        ))}
      </div>

      {/* CTA live status */}
      <div className="flex items-center gap-2 mb-2">
        <div
          className={`w-2 h-2 rounded-full flex-shrink-0 ${
            route.ctaStatus.color === 'green' ? 'bg-[#3DD68C]' : 'bg-[#F5A623]'
          }`}
        />
        <span
          className={`text-xs mono ${
            route.ctaStatus.color === 'green' ? 'text-[#3DD68C]' : 'text-[#F5A623]'
          }`}
        >
          {route.ctaStatus.text}
        </span>
      </div>

      {/* Depart / Arrive */}
      <div className="flex items-center gap-2 text-xs text-[#8888A0]">
        <span>Depart {route.departAt}</span>
        <span className="text-[#ffffff20]">·</span>
        <span>Arrive {route.arriveBy}</span>
        <span className="text-[#ffffff20]">·</span>
        <span>{route.walkDistance} walking</span>
      </div>
    </button>
  )
}
