import { useState } from 'react'

export default function EmergencyContactScreen({ onNext, onSkip }) {
  const [contactName, setContactName] = useState('')
  const [contactPhone, setContactPhone] = useState('')

  const canContinue = contactName.trim().length > 0 && contactPhone.trim().length > 0

  return (
    <div className="flex flex-col min-h-screen px-5 py-10">
      <div className="mb-10">
        <p className="text-[#F5A623] text-xs font-bold tracking-[0.15em] uppercase mono mb-3">
          Camino
        </p>
        <h1 className="text-2xl font-bold text-[#F2F2F5] leading-tight mb-2">
          Emergency contact
        </h1>
        <p className="text-sm text-[#8888A0]">
          Someone we can reach if you need help on the way.
        </p>
      </div>

      <div className="flex flex-col gap-4 flex-1">
        <div className="bg-[#1C1C24] rounded-2xl p-4 border border-[#ffffff08]">
          <div className="flex items-center gap-3 mb-1">
            <span className="text-lg">🛡️</span>
            <p className="text-xs text-[#8888A0]">
              This is only used in emergencies and never shared without your permission.
            </p>
          </div>
        </div>

        <div>
          <label className="text-xs text-[#8888A0] uppercase tracking-wider font-semibold block mb-2">
            Contact name
          </label>
          <input
            type="text"
            placeholder="e.g. Alex Johnson"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            className="w-full bg-[#1C1C24] text-[#F2F2F5] placeholder-[#8888A0] rounded-xl px-4 py-3 text-sm outline-none border border-[#ffffff10] focus:border-[#F5A623] transition-colors"
          />
        </div>

        <div>
          <label className="text-xs text-[#8888A0] uppercase tracking-wider font-semibold block mb-2">
            Phone number
          </label>
          <input
            type="tel"
            placeholder="e.g. (312) 555-0100"
            value={contactPhone}
            onChange={(e) => setContactPhone(e.target.value)}
            className="w-full bg-[#1C1C24] text-[#F2F2F5] placeholder-[#8888A0] rounded-xl px-4 py-3 text-sm outline-none border border-[#ffffff10] focus:border-[#F5A623] transition-colors"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3">
        <button
          onClick={() => canContinue && onNext({ name: contactName.trim(), phone: contactPhone.trim() })}
          className={`w-full font-bold text-base py-4 rounded-2xl transition-all active:scale-[0.98] ${
            canContinue
              ? 'bg-[#F5A623] text-[#0F0F14] hover:bg-[#e09620]'
              : 'bg-[#1C1C24] text-[#8888A0] cursor-not-allowed'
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
