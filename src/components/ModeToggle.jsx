function ModeToggle({ mode, onToggle }) {
  const isWorkMode = mode === 'Work'

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Mode
          </p>
          <p className="text-lg font-semibold text-slate-800 dark:text-slate-100">
            {mode}
          </p>
        </div>

        <button
          onClick={onToggle}
          aria-label="Toggle between Work mode and Focus Session"
          className={`relative h-8 w-16 rounded-full transition ${
            isWorkMode ? 'bg-slate-800 dark:bg-slate-700' : 'bg-emerald-500'
          }`}
        >
          <span
            className={`absolute top-1 h-6 w-6 rounded-full bg-white transition ${
              isWorkMode ? 'left-1' : 'left-9'
            }`}
          />
        </button>
      </div>

      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        Switch between full visibility and a calmer focus-oriented workspace.
      </p>
    </div>
  )
}

export default ModeToggle