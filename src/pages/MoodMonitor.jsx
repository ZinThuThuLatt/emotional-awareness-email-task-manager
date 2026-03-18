import { useEffect, useState } from 'react'
import wellnessData from '../data/wellness'
import screenTimeData from '../data/screenTime'
import WellnessLineChart from '../components/WellnessLineChart'
import CameraMonitor from '../components/CameraMonitor'

function MoodMonitor({ mode, onActivateFocusMode }) {
  const { minutesWorked, focusLimit } = screenTimeData
  const progress = Math.min((minutesWorked / focusLimit) * 100, 100)
  const latestMood = wellnessData[wellnessData.length - 1]?.mood ?? 0

  const [suggestFocusMode, setSuggestFocusMode] = useState(false)

  useEffect(() => {
    if (progress >= 85 && mode !== 'Focus Session') {
      setSuggestFocusMode(true)
    }
  }, [progress, mode])

  const handleSuggestedFocusMode = () => {
    if (mode !== 'Focus Session') {
      setSuggestFocusMode(true)
    }
  }

  const handleActivateFocusMode = () => {
    onActivateFocusMode?.()
    setSuggestFocusMode(false)
  }

  const handleDismissSuggestion = () => {
    setSuggestFocusMode(false)
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800">Mood Monitor</h1>
      <p className="mt-2 text-slate-600">
        Screen-time progress, mood trend, and adaptive support in{' '}
        <span className="font-semibold">{mode}</span>.
      </p>

      <div className="grid grid-cols-1 gap-4 mt-6 md:grid-cols-3">
        <div className="p-5 bg-white border shadow-sm rounded-2xl border-slate-200">
          <p className="text-sm text-slate-500">Minutes Worked</p>
          <p className="mt-2 text-3xl font-bold text-slate-800">{minutesWorked}</p>
        </div>

        <div className="p-5 bg-white border shadow-sm rounded-2xl border-slate-200">
          <p className="text-sm text-slate-500">Focus Limit</p>
          <p className="mt-2 text-3xl font-bold text-slate-800">{focusLimit}</p>
        </div>

        <div className="p-5 bg-white border shadow-sm rounded-2xl border-slate-200">
          <p className="text-sm text-slate-500">Latest Mood Score</p>
          <p className="mt-2 text-3xl font-bold text-slate-800">{latestMood}</p>
        </div>
      </div>

      {suggestFocusMode && mode !== 'Focus Session' && (
        <section className="p-6 mt-8 border rounded-2xl bg-amber-50 border-amber-200">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-amber-800">
                Focus Session suggested
              </h2>
              <p className="mt-1 text-sm text-amber-700">
                Your current session or detected state suggests rising overload. Switch to Focus Session to reduce non-urgent content.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleActivateFocusMode}
                className="px-4 py-3 font-medium text-white rounded-xl bg-slate-800 hover:bg-slate-700"
              >
                Activate Focus Session
              </button>
              <button
                onClick={handleDismissSuggestion}
                className="px-4 py-3 font-medium rounded-xl bg-white text-slate-700 border border-slate-300 hover:bg-slate-50"
              >
                Dismiss
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="p-6 mt-8 bg-white border shadow-sm rounded-2xl border-slate-200">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-800">Work Session Progress</h2>
            <p className="mt-1 text-sm text-slate-500">
              A quick view of workload build-up across the current session.
            </p>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold text-slate-800">{Math.round(progress)}%</p>
            <p className="text-xs text-slate-400">towards focus limit</p>
          </div>
        </div>

        <div className="w-full h-4 mt-5 overflow-hidden rounded-full bg-slate-200">
          <div
            className={`h-full rounded-full transition-all ${
              progress >= 85 ? 'bg-rose-500' : 'bg-emerald-500'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-3 text-sm text-slate-500">
          Focus Session is designed to help the user reduce overload before attention drops.
        </p>
      </section>

      <section className="p-6 mt-8 bg-white border shadow-sm rounded-2xl border-slate-200">
        <h2 className="text-xl font-semibold text-slate-800">Mood Trend by Date</h2>
        <p className="mt-1 text-sm text-slate-500">
          This line chart shows mood movement across recent tracked dates.
        </p>

        <div className="mt-6">
          <WellnessLineChart />
        </div>
      </section>

      <CameraMonitor onSuggestedFocusMode={handleSuggestedFocusMode} />
    </div>
  )
}

export default MoodMonitor