import { useState } from 'react'

export default function AddressScreen({ userName, onNext, onSkip }) {
  const [home, setHome] = useState('')
  const [work, setWork] = useState('')

  const hasAny = home.trim().length > 0 || work.trim().length > 0

  return (
    <div className="flex flex-col min-h-screen px-5 py-10">
      <div className="mb-10">
        <p className="text-[#F5A623] text-xs font-bold tracking-[0.15em] uppercase mono mb-3">
          Camino
        </p>
        <h1 className="text-2xl font-bold text-[#F2F2F5] leading-tight mb-2">
          Hi {userName},
        </h1>
        <p className="text-sm text-[#8888A0]">
          Save your frequent stops so we can find routes faster.
        </p>
      </div>

      <div className="flex flex-col gap-4 flex-1">
        <div>
          <label className="text-xs text-[#8888A0] uppercase tracking-wider font-semibold block mb-2">
            Home address
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#3DD68C]" />
            <input
              type="text"
              placeholder="e.g. 123 Main St, Chicago"
              value={home}
              onChange={(e) => setHome(e.target.value)}
              className="w-full bg-[#1C1C24] text-[#F2F2F5] placeholder-[#8888A0] rounded-xl pl-10 pr-4 py-3 text-sm outline-none border border-[#ffffff10] focus:border-[#F5A623] transition-colors"
            />
          </div>
        </div>

        <div>
          <label className="text-xs text-[#8888A0] uppercase tracking-wider font-semibold block mb-2">
            Work address
          </label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-sm bg-[#4A9EFF]" />
            <input
              type="text"
              placeholder="e.g. 456 Office Ave, Chicago"
              value={work}
              onChange={(e) => setWork(e.target.value)}
              className="w-full bg-[#1C1C24] text-[#F2F2F5] placeholder-[#8888A0] rounded-xl pl-10 pr-4 py-3 text-sm outline-none border border-[#ffffff10] focus:border-[#F5A623] transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <button
          onClick={() => onNext({ home: home.trim(), work: work.trim() })}
          className={`w-full font-bold text-base py-4 rounded-2xl transition-all active:scale-[0.98] ${
            hasAny
              ? 'bg-[#F5A623] text-[#0F0F14] hover:bg-[#e09620]'
              : 'bg-[#F5A623] text-[#0F0F14] hover:bg-[#e09620]'
          }`}
        >
          Continue →
        </button>
        <button
          onClick={onSkip}
          className="w-full text-[#8888A0] text-sm py-2 hover:text-[#F2F2F5] transition-colors"
        >
          Skip for now
        </button>
      </div>
    </div>
  )
}
