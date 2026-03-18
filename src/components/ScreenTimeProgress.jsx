import screenTimeData from '../data/screenTime'

function ScreenTimeProgress({ mode }) {
  const { minutesWorked, focusLimit } = screenTimeData
  const progress = Math.min((minutesWorked / focusLimit) * 100, 100)
  const remaining = Math.max(focusLimit - minutesWorked, 0)

  return (
    <div className="p-4 mt-6 bg-white border shadow-sm rounded-2xl border-slate-200">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-800">Screen Time</p>
          <p className="mt-1 text-xs text-slate-500">
            {mode === 'Focus Session'
              ? 'You are currently in Focus Session.'
              : 'Work session progress at a glance.'}
          </p>
        </div>

        <div className="text-right">
          <p className="text-lg font-bold text-slate-800">{minutesWorked} min</p>
          <p className="text-xs text-slate-400">of {focusLimit} min</p>
        </div>
      </div>

      <div className="w-full h-3 mt-4 overflow-hidden rounded-full bg-slate-200">
        <div
          className={`h-full rounded-full transition-all ${
            progress >= 85 ? 'bg-rose-500' : 'bg-emerald-500'
          }`}
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex items-center justify-between mt-3 text-xs text-slate-500">
        <span>{Math.round(progress)}% completed</span>
        <span>{remaining} min remaining</span>
      </div>

      <div className="p-3 mt-4 rounded-xl bg-slate-50">
        <p className="text-xs leading-5 text-slate-600">
          Focus Session auto-activates at 90 minutes to reduce overload and surface more important tasks.
        </p>
      </div>
    </div>
  )
}

export default ScreenTimeProgress