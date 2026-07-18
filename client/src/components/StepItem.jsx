const modeIcon = { walk: '🚶', bus: '🚌', train: '🚇' }

export default function StepItem({ step, isLast }) {
  return (
    <div className="flex gap-3">
      {/* Timeline */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div
          className={`w-3 h-3 rounded-full mt-1 ${
            step.type === 'walk' ? 'bg-[#F5A623]' : 'bg-[#4A9EFF]'
          }`}
        />
        {!isLast && (
          <div className="w-px bg-[#ffffff15] flex-1 my-1 min-h-[40px]" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 pb-5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-base leading-none">{modeIcon[step.type]}</span>
            <span className="text-sm text-[#F2F2F5] font-medium">{step.label}</span>
          </div>
          <span className="text-xs text-[#8888A0] mono flex-shrink-0">{step.duration}</span>
        </div>

        {/* Transit card */}
        {(step.type === 'bus' || step.type === 'train') && (
          <div className="mt-2 bg-[#252530] rounded-xl p-3 border border-[#ffffff08]">
            <div className="flex items-center gap-2 mb-1">
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: step.lineColor }}
              />
              <span className="text-xs font-bold text-[#F2F2F5] mono">{step.line}</span>
              <span className="text-xs text-[#8888A0]">{step.direction}</span>
            </div>
            <span className="text-xs text-[#3DD68C] font-semibold">
              Arrives in {step.arrivalMin} min
            </span>
          </div>
        )}

        {/* Walk distance */}
        {step.type === 'walk' && step.distance && (
          <p className="mt-1 text-xs text-[#8888A0]">{step.distance}</p>
        )}
      </div>
    </div>
  )
}
