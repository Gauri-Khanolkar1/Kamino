const tabs = [
  { id: 'home',     icon: '⌂',  label: 'Home' },
  { id: 'routes',   icon: '☰',  label: 'My Routes' },
  { id: 'settings', icon: '⚙',  label: 'Settings' },
]

export default function BottomNav({ active }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 flex justify-center z-40">
      <div className="w-full max-w-[390px] bg-[#1C1C24] border-t border-[#ffffff08] flex">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`flex-1 py-3 flex flex-col items-center gap-1 transition-colors ${
              active === tab.id ? 'text-[#F5A623]' : 'text-[#8888A0]'
            }`}
          >
            <span className="text-lg leading-none">{tab.icon}</span>
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
