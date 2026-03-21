import { useEffect, useState } from 'react'
import wellnessData from '../data/wellness'
import screenTimeData from '../data/screenTime'
import WellnessLineChart from '../components/WellnessLineChart'
import CameraMonitor from '../components/CameraMonitor'
import PageShell from '../components/ui/PageShell'
import PageHeader from '../components/ui/PageHeader'
import SectionCard from '../components/ui/SectionCard'
import StatusBanner from '../components/ui/StatusBanner'
import StatCard from '../components/ui/StatCard'
import Button from '../components/ui/Button'
import InfoPill from '../components/ui/InfoPill'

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
    <PageShell narrow>
      <PageHeader
        eyebrow="Mood Monitoring"
        title="Mood Monitor"
        description="Track workload build-up, wellbeing trends, and camera-based strain indicators before suggesting a calmer protected workspace."
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatCard
          label="Minutes Worked"
          value={minutesWorked}
          hint="Current tracked work-session length."
          tone="default"
        />

        <StatCard
          label="Focus Limit"
          value={focusLimit}
          hint="Threshold used before stronger support is suggested."
          tone="default"
        />

        <StatCard
          label="Latest Mood Score"
          value={latestMood}
          hint="Recent wellbeing reading from tracked mood data."
          tone={latestMood < 65 ? 'warning' : 'default'}
        />
      </div>

      {suggestFocusMode && mode !== 'Focus Session' && (
        <StatusBanner
          tone="warning"
          eyebrow="Adaptive Suggestion"
          title="Focus Session is recommended"
          description="Repeated strain indicators or workload build-up suggest that reducing non-urgent content may help protect attention."
          action={
            <div className="flex flex-wrap gap-3">
              <Button onClick={handleActivateFocusMode}>
                Activate Focus Session
              </Button>
              <Button variant="secondary" onClick={handleDismissSuggestion}>
                Dismiss
              </Button>
            </div>
          }
        />
      )}

      <SectionCard
        title="Work Session Progress"
        description="A quick overview of how far the current work session has progressed toward the current support threshold."
        action={
          <InfoPill tone={progress >= 85 ? 'warning' : 'default'}>
            {Math.round(progress)}% towards focus limit
          </InfoPill>
        }
      >
        <div className="space-y-4">
          <div className="h-4 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full transition-all ${
                progress >= 85 ? 'bg-rose-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="text-sm leading-6 text-slate-600">
            The system uses session duration as one of several signals when deciding whether Focus Session should be recommended.
          </p>
        </div>
      </SectionCard>

      <SectionCard
        title="Mood Trend by Date"
        description="This chart shows recent mood movement over time so the user can understand whether wellbeing is stable, improving, or declining."
      >
        <WellnessLineChart />
      </SectionCard>

      <SectionCard
        title="Camera-Based Strain Input"
        description="Camera access is optional. When enabled, the prototype uses facial-expression-related cues as a supportive indicator rather than a diagnosis."
      >
        <CameraMonitor onSuggestedFocusMode={handleSuggestedFocusMode} />
      </SectionCard>
    </PageShell>
  )
}

export default MoodMonitor