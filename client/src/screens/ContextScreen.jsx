import TogglePill from '../components/TogglePill'

const MODE_OPTIONS = [
  { value: 'walk',    label: '🚶 Walk more' },
  { value: 'transit', label: '🚇 Transit-heavy' },
  { value: 'mixed',   label: '🔀 Mixed' },
  { value: 'cycling', label: '🚲 Cycling' },
]

const URGENCY_OPTIONS = [
  { value: 'flexible', label: '☕ Flexible' },
  { value: 'hurry',    label: '⚡ In a hurry' },
]

const GROUP_OPTIONS = [
  { value: 'solo',  label: '👤 Solo' },
  { value: 'group', label: '👥 Group' },
]

const ACCESS_OPTIONS = [
  { value: 'standard',   label: '🚶 Standard' },
  { value: 'wheelchair', label: '♿ Wheelchair' },
  { value: 'stroller',   label: '🍼 Stroller' },
]

export default function ContextScreen({ preferences, setPreferences, onNext }) {
  const set = (key, val) => setPreferences((prev) => ({ ...prev, [key]: val }))

  return (
    <div className="flex flex-col min-h-screen px-5 py-10">
      {/* Header */}
      <div className="mb-8">
        <p className="text-[#F5A623] text-xs font-bold tracking-[0.15em] uppercase mono mb-3">
          Kamino
        </p>
        <h1 className="text-2xl font-bold text-[#F2F2F5] leading-tight mb-2">
          How are you traveling today?
        </h1>
        <p className="text-sm text-[#8888A0]">
          We'll find a route that fits your day.
        </p>
      </div>

      {/* Toggle groups */}
      <div className="flex flex-col gap-7 flex-1">
        <div>
          <p className="text-xs text-[#8888A0] uppercase tracking-wider font-semibold mb-3">
            Mode preference
          </p>
          <div className="flex flex-wrap gap-2">
            {MODE_OPTIONS.map((o) => (
              <TogglePill
                key={o.value}
                label={o.label}
                selected={preferences.mode === o.value}
                onClick={() => set('mode', o.value)}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs text-[#8888A0] uppercase tracking-wider font-semibold mb-3">
            Urgency
          </p>
          <div className="flex flex-wrap gap-2">
            {URGENCY_OPTIONS.map((o) => (
              <TogglePill
                key={o.value}
                label={o.label}
                selected={preferences.urgency === o.value}
                onClick={() => set('urgency', o.value)}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs text-[#8888A0] uppercase tracking-wider font-semibold mb-3">
            Traveling as
          </p>
          <div className="flex flex-wrap gap-2">
            {GROUP_OPTIONS.map((o) => (
              <TogglePill
                key={o.value}
                label={o.label}
                selected={preferences.group === o.value}
                onClick={() => set('group', o.value)}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs text-[#8888A0] uppercase tracking-wider font-semibold mb-3">
            Accessibility
          </p>
          <div className="flex flex-wrap gap-2">
            {ACCESS_OPTIONS.map((o) => (
              <TogglePill
                key={o.value}
                label={o.label}
                selected={preferences.accessibility === o.value}
                onClick={() => set('accessibility', o.value)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mt-8">
        <button
          onClick={onNext}
          className="w-full bg-[#F5A623] text-[#0F0F14] font-bold text-base py-4 rounded-2xl hover:bg-[#e09620] active:scale-[0.98] transition-all"
        >
          Find my route →
        </button>
      </div>
    </div>
  )
}
