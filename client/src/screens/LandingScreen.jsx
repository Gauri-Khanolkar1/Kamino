export default function LandingScreen({ onNext }) {
  return (
    <div className="flex flex-col min-h-screen bg-[#F5A623] px-6 py-12">
      <div className="flex-1 flex flex-col justify-center">
        <div className="mb-4">
          <div className="w-14 h-14 bg-[#0F0F14] rounded-2xl flex items-center justify-center mb-8">
            <span className="text-[#F5A623] text-2xl font-black mono">C</span>
          </div>
          <h1 className="text-5xl font-black text-[#0F0F14] leading-[1.05] tracking-tight mb-5">
            Camino
          </h1>
          <p className="text-xl font-medium text-[#0F0F14] leading-snug opacity-80">
            Commute confidently with Camino.
          </p>
        </div>
      </div>

      <div className="pb-6 space-y-3">
        <button
          onClick={onNext}
          className="w-full bg-[#0F0F14] text-[#F5A623] font-bold text-base py-4 rounded-2xl active:scale-[0.98] transition-all"
        >
          Get started →
        </button>
        <p className="text-center text-xs text-[#0F0F14] opacity-50">
          Your smart commute companion
        </p>
      </div>
    </div>
  )
}
