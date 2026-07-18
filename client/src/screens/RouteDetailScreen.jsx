import { useState } from 'react'
import StepItem from '../components/StepItem'
import BottomNav from '../components/BottomNav'

export default function RouteDetailScreen({ route, onBack }) {
  const [toast, setToast] = useState(false)

  if (!route) return null

  const handleStart = () => {
    setToast(true)
    setTimeout(() => setToast(false), 2500)
  }

  return (
    <div className="flex flex-col min-h-screen">

      {/* Header */}
      <div className="px-5 pt-10 pb-4 flex-shrink-0">
        <div className="flex items-center justify-between mb-5">
          <button
            onClick={onBack}
            className="text-[#8888A0] hover:text-[#F2F2F5] transition-colors text-xl w-8 h-8 flex items-center justify-center"
          >
            ←
          </button>
          <span className="text-sm font-semibold text-[#F2F2F5]">Route details</span>
          <button className="text-[#8888A0] hover:text-[#F2F2F5] transition-colors text-lg w-8 h-8 flex items-center justify-center">
            ↗
          </button>
        </div>

        {/* Summary card */}
        <div className="bg-[#1C1C24] rounded-2xl p-4 border border-[#ffffff08]">
          <div className="flex items-center justify-between mb-4">
            <span className="text-3xl font-bold text-[#F2F2F5]">{route.totalTime}</span>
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
          <div className="grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-[10px] text-[#8888A0] mb-1 uppercase tracking-wider">Depart</p>
              <p className="text-sm font-semibold mono text-[#F2F2F5]">{route.departAt}</p>
            </div>
            <div>
              <p className="text-[10px] text-[#8888A0] mb-1 uppercase tracking-wider">Arrive</p>
              <p className="text-sm font-semibold mono text-[#F2F2F5]">{route.arriveBy}</p>
            </div>
            <div>
              <p className="text-[10px] text-[#8888A0] mb-1 uppercase tracking-wider">Walking</p>
              <p className="text-sm font-semibold mono text-[#F2F2F5]">{route.walkDistance}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Steps — scrollable */}
      <div className="flex-1 overflow-y-auto px-5 pb-44">
        <p className="text-xs text-[#8888A0] uppercase tracking-wider font-semibold mb-4">
          Step by step
        </p>
        {route.steps.map((step, i) => (
          <StepItem
            key={i}
            step={step}
            isLast={i === route.steps.length - 1}
          />
        ))}

        {/* Safety indicator */}
        <div
          className={`mt-2 rounded-xl p-3 flex items-center gap-3 ${
            route.safetyFlag === 'safe'
              ? 'bg-[#3DD68C12] border border-[#3DD68C25]'
              : 'bg-[#F5A62312] border border-[#F5A62325]'
          }`}
        >
          <span className="text-lg">
            {route.safetyFlag === 'safe' ? '🟢' : '🟡'}
          </span>
          <span
            className={`text-sm font-medium ${
              route.safetyFlag === 'safe' ? 'text-[#3DD68C]' : 'text-[#F5A623]'
            }`}
          >
            {route.safetyFlag === 'safe'
              ? 'Well-lit route with good foot traffic'
              : 'Some sections have lower foot traffic at night'}
          </span>
        </div>
      </div>

      {/* Action buttons — floats above bottom nav */}
      <div className="fixed bottom-16 left-0 right-0 flex justify-center px-5 z-30">
        <div className="w-full max-w-[390px] flex gap-3">
          <button className="flex-1 bg-transparent border border-[#F5A623] text-[#F5A623] font-semibold py-4 rounded-2xl text-sm hover:bg-[#F5A62310] transition-colors">
            Save route
          </button>
          <button
            onClick={handleStart}
            className="flex-1 bg-[#F5A623] text-[#0F0F14] font-bold py-4 rounded-2xl text-sm hover:bg-[#e09620] active:scale-[0.98] transition-all"
          >
            Start →
          </button>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed top-8 left-0 right-0 flex justify-center z-50 px-5 pointer-events-none">
          <div className="bg-[#252530] text-[#F2F2F5] text-sm font-medium px-5 py-3 rounded-2xl shadow-2xl border border-[#ffffff15]">
            Opening in Maps 🗺️
          </div>
        </div>
      )}

      <BottomNav active="home" />
    </div>
  )
}
