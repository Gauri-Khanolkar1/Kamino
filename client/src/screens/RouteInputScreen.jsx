import BottomNav from '../components/BottomNav'

const RECENT = ['Logan Square Blue Line', 'Navy Pier', 'Wicker Park']

export default function RouteInputScreen({ routeInput, setRouteInput, onBack, onSearch }) {
  const set = (key, val) => setRouteInput((prev) => ({ ...prev, [key]: val }))

  const swap = () =>
    setRouteInput((prev) => ({ ...prev, from: prev.to, to: prev.from }))

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1 px-5 pt-10 pb-40">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={onBack}
            className="text-[#8888A0] hover:text-[#F2F2F5] transition-colors text-xl w-8 h-8 flex items-center justify-center"
          >
            ←
          </button>
          <h1 className="text-xl font-bold text-[#F2F2F5]">Where to?</h1>
        </div>

        {/* From / To inputs */}
        <div className="bg-[#1C1C24] rounded-2xl p-4 mb-4 relative">
          {/* From */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-3 h-3 rounded-full bg-[#4A9EFF] flex-shrink-0" />
            <input
              type="text"
              placeholder="Current location"
              value={routeInput.from}
              onChange={(e) => set('from', e.target.value)}
              className="flex-1 bg-transparent text-[#F2F2F5] placeholder-[#8888A0] text-sm outline-none"
            />
          </div>
          <div className="h-px bg-[#ffffff10] mx-6 mb-4" />
          {/* To */}
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-sm bg-[#F5A623] flex-shrink-0" />
            <input
              type="text"
              placeholder="Where to?"
              value={routeInput.to}
              onChange={(e) => set('to', e.target.value)}
              className="flex-1 bg-transparent text-[#F2F2F5] placeholder-[#8888A0] text-sm outline-none"
            />
          </div>
          {/* Swap */}
          <button
            onClick={swap}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#252530] rounded-full flex items-center justify-center text-[#8888A0] hover:text-[#F2F2F5] transition-colors text-lg"
          >
            ⇅
          </button>
        </div>

        {/* When */}
        <div className="bg-[#1C1C24] rounded-2xl p-4 mb-6">
          <p className="text-xs text-[#8888A0] uppercase tracking-wider font-semibold mb-3">
            When
          </p>
          <div className="flex gap-2">
            {[
              { val: 'now',       label: 'Leave now' },
              { val: 'arrive-by', label: 'Arrive by' },
            ].map((opt) => (
              <button
                key={opt.val}
                onClick={() => set('timing', opt.val)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  routeInput.timing === opt.val
                    ? 'bg-[#F5A623] text-[#0F0F14]'
                    : 'bg-[#252530] text-[#8888A0] hover:text-[#F2F2F5]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          {routeInput.timing === 'arrive-by' && (
            <input
              type="time"
              value={routeInput.arriveByTime}
              onChange={(e) => set('arriveByTime', e.target.value)}
              className="mt-3 w-full bg-[#252530] text-[#F2F2F5] rounded-xl px-4 py-2 text-sm outline-none border border-[#ffffff10]"
            />
          )}
        </div>

        {/* Recent */}
        <div>
          <p className="text-xs text-[#8888A0] uppercase tracking-wider font-semibold mb-3">
            Recent
          </p>
          <div className="flex flex-wrap gap-2">
            {RECENT.map((loc) => (
              <button
                key={loc}
                onClick={() => set('to', loc)}
                className="bg-[#1C1C24] text-[#8888A0] hover:text-[#F2F2F5] text-xs px-3 py-2 rounded-xl transition-colors border border-[#ffffff08] hover:border-[#ffffff18]"
              >
                🕐 {loc}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search button — floats above bottom nav */}
      <div className="fixed bottom-16 left-0 right-0 flex justify-center px-5 z-30">
        <div className="w-full max-w-[390px]">
          <button
            onClick={onSearch}
            className="w-full bg-[#F5A623] text-[#0F0F14] font-bold text-base py-4 rounded-2xl hover:bg-[#e09620] active:scale-[0.98] transition-all shadow-xl"
          >
            Search routes →
          </button>
        </div>
      </div>

      <BottomNav active="home" />
    </div>
  )
}
