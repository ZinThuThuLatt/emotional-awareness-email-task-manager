import wellnessData from '../data/wellness'
import TaskCard from '../components/TaskCard'
import EmailCard from '../components/EmailCard'
import WellnessLineChart from '../components/WellnessLineChart'

function Dashboard({ mode, tasks, emails, onExitFocusMode }) {
  const isFocusMode = mode === 'Focus Session'

  const visibleTasks = isFocusMode
    ? tasks.filter((task) => task.priority === 'High')
    : tasks

  const visibleEmails = isFocusMode
    ? emails.filter((email) => email.priority === 'High' || email.unread)
    : emails

  const latestMood = wellnessData[wellnessData.length - 1]?.mood ?? 0

  return (
    <div className={isFocusMode ? 'max-w-6xl' : ''}>
      {isFocusMode && (
        <section className="mb-8 rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                Focus Session
              </p>
              <h1 className="mt-2 text-3xl font-bold text-slate-800">
                Protected workspace is active
              </h1>
              <p className="mt-2 text-slate-600">
                Non-urgent emails and tasks are now reduced to lower cognitive load.
              </p>
            </div>

            <button
              onClick={onExitFocusMode}
              className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Exit Focus Session
            </button>
          </div>
        </section>
      )}

      {!isFocusMode && (
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
            <p className="mt-2 text-slate-600">
              Overview of your emails, tasks, and wellness in Work mode.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <p className="text-sm text-slate-500">Current Mode</p>
            <p className="text-lg font-semibold text-slate-800">{mode}</p>
          </div>
        </div>
      )}

      <div className={`mt-6 grid grid-cols-1 gap-4 ${isFocusMode ? 'md:grid-cols-3' : 'md:grid-cols-2 xl:grid-cols-4'}`}>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            {isFocusMode ? 'Urgent Emails' : 'Unread Emails'}
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-800">{visibleEmails.length}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            {isFocusMode ? 'Priority Tasks' : 'Tasks Due Soon'}
          </p>
          <p className="mt-2 text-3xl font-bold text-slate-800">{visibleTasks.length}</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Mood Score</p>
          <p className="mt-2 text-3xl font-bold text-slate-800">{latestMood}</p>
        </div>

        {!isFocusMode && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Support Status</p>
            <p className="mt-2 text-lg font-semibold text-emerald-600">
              Normal visibility
            </p>
          </div>
        )}
      </div>

      {isFocusMode ? (
        <div className="mt-8 grid grid-cols-1 gap-8 xl:grid-cols-2">
          <section>
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-slate-800">Top Priority Tasks</h2>
              <p className="mt-1 text-sm text-slate-500">
                Only the most important tasks remain visible.
              </p>
            </div>

            <div className="space-y-3">
              {visibleTasks.slice(0, 3).map((task) => (
                <TaskCard key={task.id} task={task} compact />
              ))}
            </div>
          </section>

          <section>
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-slate-800">Important Emails</h2>
              <p className="mt-1 text-sm text-slate-500">
                Urgent and unread messages only.
              </p>
            </div>

            <div className="space-y-3">
              {visibleEmails.slice(0, 3).map((email) => (
                <EmailCard key={email.id} email={email} compact />
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-800">Task Overview</h2>
              <span className="text-sm text-slate-500">All current tasks</span>
            </div>

            <div className="space-y-4">
              {visibleTasks.slice(0, 3).map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </section>

          <section>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-800">Inbox Overview</h2>
              <span className="text-sm text-slate-500">Recent inbox activity</span>
            </div>

            <div className="space-y-4">
              {visibleEmails.slice(0, 3).map((email) => (
                <EmailCard key={email.id} email={email} />
              ))}
            </div>
          </section>
        </div>
      )}

      {isFocusMode && (
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-800">Wellness Tracker</h2>
              <p className="mt-1 text-sm text-slate-500">
                Mood trend during adaptive support.
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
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