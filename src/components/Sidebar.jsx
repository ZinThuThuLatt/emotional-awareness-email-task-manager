import ModeToggle from './ModeToggle'
import ScreenTimeProgress from './ScreenTimeProgress'
import BreathingWidget from './BreathingWidget'

const navItems = ['Dashboard', 'Tasks', 'Email', 'Mood Monitor', 'Breathing']

function Sidebar({ currentPage, setCurrentPage, mode, onToggleMode }) {
  const isFocusMode = mode === 'Focus Session'

  return (
    <aside
      className={`flex h-full flex-col border-r p-4 transition-colors ${
        isFocusMode
          ? 'border-emerald-200 bg-emerald-100'
          : 'border-slate-200 bg-slate-50'
      }`}
    >
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Wellness Hub</h1>
        <p className="mt-1 text-sm text-slate-500">Adaptive email and task manager</p>
      </div>

      {isFocusMode && (
        <div className="mb-4 rounded-2xl border border-emerald-300 bg-white/70 p-4">
          <p className="text-sm font-semibold text-emerald-700">Focus Session Active</p>
          <p className="mt-1 text-xs leading-5 text-slate-600">
            Non-urgent content is reduced so you can stay on priority work.
          </p>
        </div>
      )}

      <ModeToggle mode={mode} onToggle={onToggleMode} />
      <ScreenTimeProgress mode={mode} />

      <nav className="mt-6 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = currentPage === item

          return (
            <button
              key={item}
              onClick={() => setCurrentPage(item)}
              className={`w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                isActive
                  ? isFocusMode
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-800 text-white'
                  : 'text-slate-700 hover:bg-white/70'
              }`}
            >
              {item}
            </button>
          )
        })}
      </nav>

      <BreathingWidget mode={mode} />
    </aside>
  )
}

export default Sidebar