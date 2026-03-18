import wellnessData from '../data/wellness'
import TaskCard from '../components/TaskCard'
import EmailCard from '../components/EmailCard'
import WellnessLineChart from '../components/WellnessLineChart'

function Dashboard({ mode, tasks, emails }) {
  const isFocusMode = mode === 'Focus Session'

  const visibleTasks = isFocusMode
    ? tasks.filter((task) => task.priority === 'High')
    : tasks

  const visibleEmails = isFocusMode
    ? emails.filter((email) => email.priority === 'High' || email.unread)
    : emails

  const latestMood = wellnessData[wellnessData.length - 1]?.mood ?? 0

  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
          <p className="mt-2 text-slate-600">
            {isFocusMode
              ? 'Focus Session is reducing visual noise and surfacing only the most important items.'
              : 'Overview of your emails, tasks, and wellness in Work mode.'}
          </p>
        </div>

        <div className="px-4 py-3 bg-white border shadow-sm rounded-2xl border-slate-200">
          <p className="text-sm text-slate-500">Current Mode</p>
          <p className="text-lg font-semibold text-slate-800">{mode}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 mt-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="p-5 bg-white border shadow-sm rounded-2xl border-slate-200">
          <p className="text-sm text-slate-500">
            {isFocusMode ? 'Urgent Emails' : 'Unread Emails'}
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-800">{visibleEmails.length}</p>
        </div>

        <div className="p-5 bg-white border shadow-sm rounded-2xl border-slate-200">
          <p className="text-sm text-slate-500">
            {isFocusMode ? 'Priority Tasks' : 'Tasks Due Soon'}
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-800">{visibleTasks.length}</p>
        </div>

        <div className="p-5 bg-white border shadow-sm rounded-2xl border-slate-200">
          <p className="text-sm text-slate-500">Mood Score</p>
          <p className="mt-2 text-3xl font-bold text-slate-800">{latestMood}</p>
        </div>

        <div className="p-5 bg-white border shadow-sm rounded-2xl border-slate-200">
          <p className="text-sm text-slate-500">Support Status</p>
          <p className="mt-2 text-lg font-semibold text-emerald-600">
            {isFocusMode ? 'Distractions reduced' : 'Normal visibility'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 mt-8 xl:grid-cols-2">
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-slate-800">
              {isFocusMode ? 'Priority Tasks' : 'Task Overview'}
            </h2>
            <span className="text-sm text-slate-500">
              {isFocusMode ? 'Only high-priority items are shown' : 'All current tasks'}
            </span>
          </div>

          <div className="space-y-4">
            {visibleTasks.slice(0, 3).map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-slate-800">
              {isFocusMode ? 'Important Emails' : 'Inbox Overview'}
            </h2>
            <span className="text-sm text-slate-500">
              {isFocusMode ? 'Low-priority messages are hidden' : 'Recent inbox activity'}
            </span>
          </div>

          <div className="space-y-4">
            {visibleEmails.slice(0, 3).map((email) => (
              <EmailCard key={email.id} email={email} />
            ))}
          </div>
        </section>
      </div>

      {isFocusMode && (
        <section className="p-6 mt-8 bg-white border shadow-sm rounded-2xl border-slate-200">
          <div className="flex flex-col gap-2 mb-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-800">Wellness Tracker</h2>
              <p className="mt-1 text-sm text-slate-500">
                Mood trend across recent days during adaptive support.
              </p>
            </div>
            <div className="px-3 py-2 text-sm font-medium rounded-xl bg-emerald-50 text-emerald-700">
              Focus Session auto-activates at 90 minutes
            </div>
          </div>

          <WellnessLineChart />
        </section>
      )}
    </div>
  )
}

export default Dashboard