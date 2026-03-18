import ModeToggle from './ModeToggle'
import ScreenTimeProgress from './ScreenTimeProgress'

const navItems = ['Dashboard', 'Tasks', 'Email', 'Mood Monitor', 'Breathing']

function Sidebar({ currentPage, setCurrentPage, mode, onToggleMode }) {
  return (
    <aside className="flex flex-col h-full p-4 border-r bg-slate-50 border-slate-200">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Wellness Hub</h1>
        <p className="mt-1 text-sm text-slate-500">Adaptive email and task manager</p>
      </div>

      <ModeToggle mode={mode} onToggle={onToggleMode} />

      <ScreenTimeProgress mode={mode} />

      <nav className="flex flex-col gap-2 mt-6">
        {navItems.map((item) => {
          const isActive = currentPage === item

          return (
            <button
              key={item}
              onClick={() => setCurrentPage(item)}
              className={`w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                isActive
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-700 hover:bg-slate-200'
              }`}
            >
              {item}
            </button>
          )
        })}
      </nav>

      <div className="p-4 mt-auto border bg-white rounded-2xl border-slate-200">
        <p className="text-sm font-semibold text-slate-800">Breathing Panel</p>
        <p className="mt-2 text-xs leading-5 text-slate-500">
          A mini breathing animation can stay pinned here to support focus recovery.
        </p>
      </div>
    </aside>
  )
}

export default Sidebar