import { useEffect, useState } from 'react'
import PageShell from '../components/ui/PageShell'
import PageHeader from '../components/ui/PageHeader'
import SectionCard from '../components/ui/SectionCard'
import StatusBanner from '../components/ui/StatusBanner'
import Button from '../components/ui/Button'
import InfoPill from '../components/ui/InfoPill'

function Breathing({ mode }) {
  const [isRunning, setIsRunning] = useState(true)
  const [phase, setPhase] = useState('Inhale')
  const [cycleCount, setCycleCount] = useState(0)

  useEffect(() => {
    if (!isRunning) return

    const interval = setInterval(() => {
      setPhase((prev) => {
        const nextPhase = prev === 'Inhale' ? 'Exhale' : 'Inhale'

        if (prev === 'Exhale') {
          setCycleCount((count) => count + 1)
        }

        return nextPhase
      })
    }, 4000)

    return () => clearInterval(interval)
  }, [isRunning])

  const isFocusMode = mode === 'Focus Session'
  const isInhale = phase === 'Inhale'

  return (
    <PageShell narrow>
      <PageHeader
        eyebrow="Breathing Support"
        title="Breathing"
        description="A short guided breathing space to help the user reset attention, regulate pace, and recover focus without leaving the productivity environment."
      />

      {isFocusMode && (
        <StatusBanner
          tone="focus"
          eyebrow="Focus Session Support"
          title="A short reset can help sustain attention"
          description="Breathing support remains available while Focus Session is active so the user can regulate strain without opening a separate tool."
        />
      )}

      <SectionCard
        title="Guided Breathing"
        description="Use this short breathing rhythm to reduce mental clutter and settle before returning to priority work."
        action={
          <div className="flex flex-wrap gap-3">
            <Button
              variant={isRunning ? 'primary' : 'focus'}
              onClick={() => setIsRunning((prev) => !prev)}
            >
              {isRunning ? 'Pause Session' : 'Resume Session'}
            </Button>

            <Button
              variant="secondary"
              onClick={() => {
                setIsRunning(false)
                setPhase('Inhale')
                setCycleCount(0)
              }}
            >
              Reset
            </Button>
          </div>
        }
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col items-center justify-center rounded-3xl bg-slate-50 px-6 py-10">
            <div className="relative flex h-72 w-72 items-center justify-center">
              <div
                className={`absolute rounded-full transition-all duration-[4000ms] ease-in-out ${
                  isRunning
                    ? isInhale
                      ? 'h-64 w-64 bg-emerald-200/70'
                      : 'h-40 w-40 bg-emerald-300/80'
                    : 'h-52 w-52 bg-slate-200'
                }`}
              />

              <div
                className={`absolute rounded-full transition-all duration-[4000ms] ease-in-out ${
                  isRunning
                    ? isInhale
                      ? 'h-48 w-48 bg-white/70'
                      : 'h-28 w-28 bg-white/80'
                    : 'h-40 w-40 bg-white/80'
                }`}
              />

              <div className="relative text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {isRunning ? phase : 'Paused'}
                </p>
                <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                  {isRunning
                    ? isInhale
                      ? 'Breathe in slowly'
                      : 'Release gently'
                    : 'Resume when ready'}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-medium text-slate-500">Current Mode</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">{mode}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-medium text-slate-500">Current Phase</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {isRunning ? phase : 'Paused'}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-medium text-slate-500">Completed Cycles</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">{cycleCount}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-700">Suggested Use</p>
                <InfoPill tone={isFocusMode ? 'focus' : 'default'}>
                  {isFocusMode ? 'Use during Focus Session' : 'Use during short resets'}
                </InfoPill>
              </div>

              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                <li>Use before returning to a demanding task.</li>
                <li>Use during short break sessions between work cycles.</li>
                <li>Use when Focus Session is active and strain is rising.</li>
              </ul>
            </div>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Why this matters"
        description="Breathing support is kept inside the same workspace so the user can regulate attention without disrupting the broader workflow."
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="text-base font-semibold text-slate-900">Low disruption</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              The user can reset quickly without leaving the task environment.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="text-base font-semibold text-slate-900">Attention recovery</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              A guided pause can help reduce overload before re-engaging with priority work.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="text-base font-semibold text-slate-900">Integrated support</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Wellness tools remain part of the productivity system rather than separate from it.
            </p>
          </div>
        </div>
      </SectionCard>
    </PageShell>
  )
}

export default Breathing