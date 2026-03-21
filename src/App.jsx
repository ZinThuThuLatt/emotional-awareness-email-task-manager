import { useEffect, useState } from 'react'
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
  const [theme, setTheme] = useState('light')

  const [tasks, setTasks] = useState(initialTasks)
  const [emails, setEmails] = useState(initialEmails)

  const [focusDurationMinutes, setFocusDurationMinutes] = useState(90)
  const [breakDurationMinutes, setBreakDurationMinutes] = useState(10)
  const [sessionType, setSessionType] = useState('focus')
  const [elapsedMinutes, setElapsedMinutes] = useState(0)
  const [completedSessions, setCompletedSessions] = useState(0)

  const isFocusMode = mode === 'Focus Session'
  const targetMinutes =
    sessionType === 'focus' ? focusDurationMinutes : breakDurationMinutes

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light'
    setTheme(savedTheme)
  }, [])

  useEffect(() => {
    localStorage.setItem('theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedMinutes((prev) => {
        const next = prev + 1

        if (next >= targetMinutes) {
          if (sessionType === 'focus') {
            setCompletedSessions((count) => count + 1)
            setSessionType('break')
          } else {
            setSessionType('focus')
          }
          return 0
        }

        return next
      })
    }, 1000) // testing mode: 1 second = 1 minute

    return () => clearInterval(interval)
  }, [sessionType, targetMinutes])

  const handleToggleMode = () => {
    setMode((prevMode) => (prevMode === 'Work' ? 'Focus Session' : 'Work'))
  }

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const handleActivateFocusMode = () => {
    setMode('Focus Session')
  }

  const handleExitFocusMode = () => {
    setMode('Work')
  }

  const handleFocusDurationChange = (value) => {
    if (!value || value < 1) return
    setFocusDurationMinutes(value)
    if (sessionType === 'focus') {
      setElapsedMinutes(0)
    }
  }

  const handleBreakDurationChange = (value) => {
    if (!value || value < 1) return
    setBreakDurationMinutes(value)
    if (sessionType === 'break') {
      setElapsedMinutes(0)
    }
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

  return (
  <div
    className={`min-h-screen transition-colors ${
      isFocusMode
        ? 'bg-emerald-50 dark:bg-slate-950'
        : 'bg-slate-100 dark:bg-slate-950'
    }`}
  >
    <div className="grid min-h-screen grid-cols-12">
      <div className="col-span-12 md:col-span-4 lg:col-span-3 xl:col-span-2">
        <Sidebar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          mode={mode}
          onToggleMode={handleToggleMode}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          sessionType={sessionType}
          elapsedMinutes={elapsedMinutes}
          targetMinutes={targetMinutes}
          completedSessions={completedSessions}
          focusDurationMinutes={focusDurationMinutes}
          breakDurationMinutes={breakDurationMinutes}
          onFocusDurationChange={handleFocusDurationChange}
          onBreakDurationChange={handleBreakDurationChange}
        />
      </div>

      <main
        className={`col-span-12 min-h-screen overflow-y-auto p-6 transition-all md:col-span-8 lg:col-span-9 xl:col-span-10 ${
          isFocusMode ? 'md:px-10 lg:px-14' : ''
        } ${
          isFocusMode
            ? 'bg-emerald-50 dark:bg-slate-950'
            : 'bg-slate-100 dark:bg-slate-950'
        }`}
      >
        {renderPage()}
      </main>
    </div>
  </div>
)

}

export default App