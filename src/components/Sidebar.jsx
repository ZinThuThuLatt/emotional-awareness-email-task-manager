import ModeToggle from './ModeToggle'
import ScreenTimeProgress from './ScreenTimeProgress'
import BreathingWidget from './BreathingWidget'
import Button from './ui/Button'

const navItems = ['Dashboard', 'Tasks', 'Email', 'Mood Monitor', 'Breathing']

function Sidebar({
  currentPage,
  setCurrentPage,
  mode,
  onToggleMode,
  theme,
  onToggleTheme,
  sessionType,
  elapsedMinutes,
  targetMinutes,
  completedSessions,
  focusDurationMinutes,
  breakDurationMinutes,
  onFocusDurationChange,
  onBreakDurationChange,
}) {
  const isFocusMode = mode === 'Focus Session'
  const isBreak = sessionType === 'break'

  return (
    <aside
      className={`flex h-full flex-col border-r p-4 transition-colors ${
        isFocusMode
          ? 'border-emerald-200 bg-emerald-100 dark:border-slate-800 dark:bg-slate-900'
          : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900'
      }`}
    >
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
          Wellness Hub
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Adaptive email and task manager
        </p>
      </div>

      {isFocusMode && !isBreak && (
        <div className="mb-4 rounded-2xl border border-emerald-300 bg-white/70 p-4 dark:border-emerald-900 dark:bg-slate-900/70">
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            Focus Session Active
          </p>
          <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">
            Non-urgent content is reduced so you can stay on priority work.
          </p>
        </div>
      )}

      {isBreak && (
        <div className="mb-4 rounded-2xl border border-sky-300 bg-white/70 p-4 dark:border-sky-900 dark:bg-slate-900/70">
          <p className="text-sm font-semibold text-sky-700 dark:text-sky-400">
            Break Session Active
          </p>
          <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">
            Take a short reset before the next productive session.
          </p>
        </div>
      )}

      <nav className="flex flex-col gap-2">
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
                    : 'bg-slate-800 text-white dark:bg-slate-700'
                  : 'text-slate-700 hover:bg-white/70 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {item}
            </button>
          )
        })}
      </nav>

      <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-4">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            Session Controls
          </p>
          <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
            Track productive time and switch between full visibility and protected focus.
          </p>
        </div>

        <ScreenTimeProgress
          mode={mode}
          sessionType={sessionType}
          elapsedMinutes={elapsedMinutes}
          targetMinutes={targetMinutes}
          completedSessions={completedSessions}
          focusDurationMinutes={focusDurationMinutes}
          breakDurationMinutes={breakDurationMinutes}
          onFocusDurationChange={onFocusDurationChange}
          onBreakDurationChange={onBreakDurationChange}
        />

        <div className="mt-4">
          <ModeToggle mode={mode} onToggle={onToggleMode} />
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Appearance
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Switch between light and dark mode
            </p>
          </div>

          <Button variant="secondary" onClick={onToggleTheme} className="px-4 py-2">
            {theme === 'light' ? 'Dark' : 'Light'}
          </Button>
        </div>
      </div>

      <BreathingWidget mode={mode} />
    </aside>
  )
}

export default Sidebar