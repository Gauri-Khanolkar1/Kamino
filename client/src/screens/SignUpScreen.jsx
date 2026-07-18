import { useState } from 'react'

export default function SignUpScreen({ onNext }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const canContinue = name.trim().length > 0 && email.trim().length > 0

  return (
    <div className="flex flex-col min-h-screen px-5 py-10">
      <div className="mb-10">
        <p className="text-[#F5A623] text-xs font-bold tracking-[0.15em] uppercase mono mb-3">
          Camino
        </p>
        <h1 className="text-2xl font-bold text-[#F2F2F5] leading-tight mb-2">
          Create your account
        </h1>
        <p className="text-sm text-[#8888A0]">
          A few quick details to get you started.
        </p>
      </div>

      <div className="flex flex-col gap-4 flex-1">
        <div>
          <label className="text-xs text-[#8888A0] uppercase tracking-wider font-semibold block mb-2">
            Name
          </label>
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-[#1C1C24] text-[#F2F2F5] placeholder-[#8888A0] rounded-xl px-4 py-3 text-sm outline-none border border-[#ffffff10] focus:border-[#F5A623] transition-colors"
          />
        </div>

        <div>
          <label className="text-xs text-[#8888A0] uppercase tracking-wider font-semibold block mb-2">
            Email
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-[#1C1C24] text-[#F2F2F5] placeholder-[#8888A0] rounded-xl px-4 py-3 text-sm outline-none border border-[#ffffff10] focus:border-[#F5A623] transition-colors"
          />
        </div>
      </div>

      <div className="mt-8">
        <button
          onClick={() => canContinue && onNext({ name: name.trim(), email: email.trim() })}
          className={`w-full font-bold text-base py-4 rounded-2xl transition-all active:scale-[0.98] ${
            canContinue
              ? 'bg-[#F5A623] text-[#0F0F14] hover:bg-[#e09620]'
              : 'bg-[#1C1C24] text-[#8888A0] cursor-not-allowed'
          }`}
        >
          Continue →
        </button>
      </div>
    </div>
  )
}
