import { useEffect, useState } from 'react'
import Button from './ui/Button'

function BreathingWidget({ mode }) {
  const [isRunning, setIsRunning] = useState(true)
  const [phase, setPhase] = useState('Inhale')

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setPhase((prev) => (prev === 'Inhale' ? 'Exhale' : 'Inhale'))
    }, 4000)

    return () => clearInterval(interval)
  }, [isRunning])

  const isFocusMode = mode === 'Focus Session'
  const isInhale = phase === 'Inhale'

  return (
    <div
      className={`mt-auto rounded-2xl border p-4 shadow-sm transition-colors ${
        isFocusMode
          ? 'border-emerald-200 bg-white dark:border-slate-800 dark:bg-slate-900'
          : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            Breathing
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            A gentle pause for focus recovery
          </p>
        </div>

        <Button
          variant="soft"
          onClick={() => setIsRunning((prev) => !prev)}
          className="px-3 py-2 text-xs"
        >
          {isRunning ? 'Pause' : 'Start'}
        </Button>
      </div>

      <div className="mt-4 flex flex-col items-center justify-center">
        <div className="relative flex h-28 w-28 items-center justify-center">
          <div
            className={`absolute rounded-full transition-all duration-[4000ms] ease-in-out ${
              isRunning
                ? isInhale
                  ? 'h-24 w-24 bg-emerald-200/80 dark:bg-emerald-700/50'
                  : 'h-16 w-16 bg-emerald-300/80 dark:bg-emerald-600/60'
                : 'h-20 w-20 bg-slate-200 dark:bg-slate-700'
            }`}
          />
          <div className="relative text-center">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              {isRunning ? phase : 'Paused'}
            </p>
          </div>
        </div>

        <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
          {isRunning
            ? isInhale
              ? 'Breathe in slowly'
              : 'Breathe out gently'
            : 'Resume when ready'}
        </p>
      </div>
    </div>
  )
}

export default BreathingWidget