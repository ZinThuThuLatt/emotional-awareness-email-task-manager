function ScreenTimeProgress({
  mode,
  sessionType,
  elapsedMinutes,
  targetMinutes,
  completedSessions,
  focusDurationMinutes,
  breakDurationMinutes,
  onFocusDurationChange,
  onBreakDurationChange,
}) {
  const progress = Math.min((elapsedMinutes / targetMinutes) * 100, 100)
  const remaining = Math.max(targetMinutes - elapsedMinutes, 0)

  const quotes = [
    'Small steps build meaningful progress.',
    'Protect your focus and let priorities lead.',
    'Consistency matters more than intensity.',
    'A clear mind supports better work.',
    'You are making steady progress.',
  ]

  const motivationalQuote = quotes[completedSessions % quotes.length]
  const isBreak = sessionType === 'break'

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-800">Screen Time</p>
          <p className="mt-1 text-xs text-slate-500">
            {isBreak
              ? 'Break session is currently active.'
              : `Productive timer is running in ${mode}.`}
          </p>
        </div>

        <div className="text-right">
          <p className="text-lg font-bold text-slate-800">{elapsedMinutes} min</p>
          <p className="text-xs text-slate-400">of {targetMinutes} min</p>
        </div>
      </div>

      <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className={`h-full rounded-full transition-all ${
            isBreak
              ? 'bg-sky-500'
              : progress >= 85
              ? 'bg-rose-500'
              : 'bg-emerald-500'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
        <span>{Math.round(progress)}% completed</span>
        <span>{remaining} min remaining</span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3">
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs font-medium text-slate-700">
            Completed productive sessions: {completedSessions}
          </p>
          <p className="mt-2 text-xs leading-5 text-slate-500">
            {motivationalQuote}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs font-medium text-slate-700">Session settings</p>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-500">Focus (min)</label>
              <input
                type="number"
                min="1"
                value={focusDurationMinutes}
                onChange={(e) => onFocusDurationChange(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="text-xs text-slate-500">Break (min)</label>
              <input
                type="number"
                min="1"
                value={breakDurationMinutes}
                onChange={(e) => onBreakDurationChange(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ScreenTimeProgress