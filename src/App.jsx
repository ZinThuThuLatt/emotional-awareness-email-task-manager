import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Tasks from './pages/Tasks'
import Email from './pages/Email'
import MoodMonitor from './pages/MoodMonitor'
import Breathing from './pages/Breathing'
import initialTasks from './data/tasks'
import initialEmails from './data/emails'

function App() {
  const [currentPage, setCurrentPage] = useState('Dashboard')
  const [mode, setMode] = useState('Work')
  const [tasks, setTasks] = useState(initialTasks)
  const [emails, setEmails] = useState(initialEmails)

  const handleToggleMode = () => {
    setMode((prevMode) => (prevMode === 'Work' ? 'Focus Session' : 'Work'))
  }

  const handleActivateFocusMode = () => {
    setMode('Focus Session')
  }

  const handleExitFocusMode = () => {
    setMode('Work')
  }

  const handleAddTask = (newTask) => {
    setTasks((prevTasks) => [
      {
        id: Date.now(),
        ...newTask,
      },
      ...prevTasks,
    ])
  }

  const handleToggleTaskComplete = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: task.status === 'Completed' ? 'In Progress' : 'Completed',
            }
          : task
      )
    )
  }

  const handleAddEmail = (newEmail) => {
    setEmails((prevEmails) => [
      {
        id: Date.now(),
        time: 'Just now',
        unread: true,
        ...newEmail,
      },
      ...prevEmails,
    ])
  }

  const handleToggleEmailRead = (emailId) => {
    setEmails((prevEmails) =>
      prevEmails.map((email) =>
        email.id === emailId
          ? {
              ...email,
              unread: !email.unread,
            }
          : email
      )
    )
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'Dashboard':
        return (
          <Dashboard
            mode={mode}
            tasks={tasks}
            emails={emails}
            onExitFocusMode={handleExitFocusMode}
          />
        )
      case 'Tasks':
        return (
          <Tasks
            mode={mode}
            tasks={tasks}
            onAddTask={handleAddTask}
            onToggleComplete={handleToggleTaskComplete}
            onExitFocusMode={handleExitFocusMode}
          />
        )
      case 'Email':
        return (
          <Email
            mode={mode}
            emails={emails}
            onAddEmail={handleAddEmail}
            onToggleRead={handleToggleEmailRead}
            onExitFocusMode={handleExitFocusMode}
          />
        )
      case 'Mood Monitor':
        return (
          <MoodMonitor
            mode={mode}
            onActivateFocusMode={handleActivateFocusMode}
          />
        )
      case 'Breathing':
        return <Breathing mode={mode} />
      default:
        return (
          <Dashboard
            mode={mode}
            tasks={tasks}
            emails={emails}
            onExitFocusMode={handleExitFocusMode}
          />
        )
    }
  }

  const isFocusMode = mode === 'Focus Session'

  return (
    <div
      className={`h-screen transition-colors ${
        isFocusMode ? 'bg-emerald-50' : 'bg-slate-100'
      }`}
    >
      <div className="grid h-full grid-cols-12">
        <div className="col-span-12 md:col-span-4 lg:col-span-3 xl:col-span-2">
          <Sidebar
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            mode={mode}
            onToggleMode={handleToggleMode}
          />
        </div>

        <main
          className={`col-span-12 overflow-y-auto p-6 transition-all md:col-span-8 lg:col-span-9 xl:col-span-10 ${
            isFocusMode ? 'md:px-10 lg:px-14' : ''
          }`}
        >
          {renderPage()}
        </main>
      </div>
    </div>
  )
}

export default App