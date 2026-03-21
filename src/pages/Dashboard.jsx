import wellnessData from '../data/wellness'
import TaskCard from '../components/TaskCard'
import EmailCard from '../components/EmailCard'
import WellnessLineChart from '../components/WellnessLineChart'
import PageShell from '../components/ui/PageShell'
import PageHeader from '../components/ui/PageHeader'
import SectionCard from '../components/ui/SectionCard'
import StatusBanner from '../components/ui/StatusBanner'
import StatCard from '../components/ui/StatCard'
import Button from '../components/ui/Button'
import InfoPill from '../components/ui/InfoPill'

function Dashboard({ mode, tasks, emails, onExitFocusMode }) {
  const isFocusMode = mode === 'Focus Session'

  const visibleTasks = isFocusMode
    ? tasks.filter((task) => task.priority === 'High')
    : tasks

  const visibleEmails = isFocusMode
    ? emails.filter((email) => email.priority === 'High' || email.unread)
    : emails

  const latestMood = wellnessData[wellnessData.length - 1]?.mood ?? 0
  const unreadCount = emails.filter((email) => email.unread).length
  const highPriorityTasks = tasks.filter((task) => task.priority === 'High').length

  return (
    <PageShell narrow={isFocusMode}>
      {isFocusMode ? (
        <StatusBanner
          tone="focus"
          eyebrow="Focus Session"
          title="Protected workspace is active"
          description="Non-urgent emails and tasks are reduced so you can stay on the most important work with less cognitive load."
          action={
            <Button variant="secondary" onClick={onExitFocusMode}>
              Exit Focus Session
            </Button>
          }
        />
      ) : (
        <PageHeader
          eyebrow="Overview"
          title="Dashboard"
          description="A unified view of workload, communication, session progress, and wellbeing support."
          action={
            <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <p className="text-sm text-slate-500">Current Mode</p>
              <p className="text-lg font-semibold text-slate-900">{mode}</p>
            </div>
          }
        />
      )}

      <div
        className={`grid grid-cols-1 gap-4 ${
          isFocusMode ? 'md:grid-cols-3' : 'md:grid-cols-2 xl:grid-cols-4'
        }`}
      >
        <StatCard
          label={isFocusMode ? 'Urgent Emails' : 'Unread Emails'}
          value={isFocusMode ? visibleEmails.length : unreadCount}
          hint={
            isFocusMode
              ? 'Only urgent and unread messages are surfaced.'
              : 'Messages that may still require attention.'
          }
          tone={isFocusMode ? 'focus' : 'default'}
        />

        <StatCard
          label={isFocusMode ? 'Priority Tasks' : 'High-Priority Tasks'}
          value={isFocusMode ? visibleTasks.length : highPriorityTasks}
          hint={
            isFocusMode
              ? 'Only top-priority tasks remain visible.'
              : 'Tasks that should be handled first.'
          }
          tone={isFocusMode ? 'focus' : 'default'}
        />

        <StatCard
          label="Mood Score"
          value={latestMood}
          hint="Recent tracked wellbeing score."
          tone={latestMood < 65 ? 'warning' : isFocusMode ? 'focus' : 'default'}
        />

        {!isFocusMode && (
          <StatCard
            label="Support Status"
            value="Active"
            hint="Adaptive wellness support is available when strain builds up."
            tone="default"
          />
        )}
      </div>

      {isFocusMode ? (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <SectionCard
            title="Top Priority Tasks"
            description="Only the most important tasks remain visible during Focus Session."
          >
            <div className="space-y-3">
              {visibleTasks.slice(0, 3).map((task) => (
                <TaskCard key={task.id} task={task} compact />
              ))}
            </div>
          </SectionCard>

          <SectionCard
            title="Important Emails"
            description="Only urgent and unread messages are shown to reduce distraction."
          >
            <div className="space-y-3">
              {visibleEmails.slice(0, 3).map((email) => (
                <EmailCard key={email.id} email={email} compact />
              ))}
            </div>
          </SectionCard>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <SectionCard
            title="Priority Tasks"
            description="Your most important tasks across the current workload."
            action={<InfoPill>{highPriorityTasks} high-priority items</InfoPill>}
          >
            <div className="space-y-4">
              {tasks
                .filter((task) => task.priority === 'High')
                .slice(0, 3)
                .map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
            </div>
          </SectionCard>

          <SectionCard
            title="Inbox Overview"
            description="Unread and important messages that may need follow-up."
            action={<InfoPill>{unreadCount} unread messages</InfoPill>}
          >
            <div className="space-y-4">
              {emails
                .filter((email) => email.unread || email.priority === 'High')
                .slice(0, 3)
                .map((email) => (
                  <EmailCard key={email.id} email={email} />
                ))}
            </div>
          </SectionCard>
        </div>
      )}

      <SectionCard
        title="Wellness Tracker"
        description={
          isFocusMode
            ? 'Mood trend during adaptive support and protected attention mode.'
            : 'A quick overview of recent wellbeing movement across tracked days.'
        }
        action={
          <InfoPill tone={isFocusMode ? 'focus' : 'default'}>
            {isFocusMode
              ? 'Focus Session support is active'
              : 'Monitoring is available'}
          </InfoPill>
        }
      >
        <WellnessLineChart />
      </SectionCard>
    </PageShell>
  )
}

export default Dashboard