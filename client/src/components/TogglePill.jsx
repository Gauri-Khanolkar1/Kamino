export default function TogglePill({ label, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
        selected
          ? 'bg-[#F5A623] text-[#0F0F14]'
          : 'bg-[#1C1C24] text-[#8888A0] border border-[#ffffff10] hover:text-[#F2F2F5] hover:border-[#ffffff20]'
      }`}
    >
      {label}
    </button>
  )
}
