import { useState } from 'react'
import TaskCard from '../components/TaskCard'

function Tasks({ mode, tasks, onAddTask, onToggleComplete, onExitFocusMode }) {
  const isFocusMode = mode === 'Focus Session'
  const visibleTasks = isFocusMode
    ? tasks.filter((task) => task.priority === 'High')
    : tasks

  const [formData, setFormData] = useState({
    title: '',
    priority: 'Medium',
    due: '',
    category: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!formData.title.trim() || !formData.due.trim() || !formData.category.trim()) {
      return
    }

    onAddTask({
      title: formData.title,
      priority: formData.priority,
      due: formData.due,
      status: 'Not Started',
      category: formData.category,
    })

    setFormData({
      title: '',
      priority: 'Medium',
      due: '',
      category: '',
    })
  }

  return (
    <div className={isFocusMode ? 'max-w-5xl' : ''}>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Tasks</h1>
          <p className="mt-2 text-slate-600">
            {isFocusMode
              ? 'Focus Session is showing only high-priority tasks.'
              : 'Manage all current tasks in Work mode.'}
          </p>
        </div>

        {isFocusMode && (
          <button
            onClick={onExitFocusMode}
            className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Exit Focus Session
          </button>
        )}
      </div>

      {!isFocusMode && (
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-800">Create New Task</h2>
          <p className="mt-1 text-sm text-slate-500">
            Add a new task with a title, priority, due time, and category.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Task title"
              className="rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-300"
            />

            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="Category"
              className="rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-300"
            />

            <input
              type="text"
              name="due"
              value={formData.due}
              onChange={handleChange}
              placeholder="Due date or time"
              className="rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-300"
            />

            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-300"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="rounded-xl bg-slate-800 px-5 py-3 font-medium text-white transition hover:bg-slate-700"
              >
                Add Task
              </button>
            </div>
          </form>
        </section>
      )}

      {isFocusMode && (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-emerald-700">
            Non-urgent tasks are hidden to reduce overload and maintain attention on top priorities.
          </p>
        </div>
      )}

      <div className={`mt-6 grid grid-cols-1 gap-4 ${isFocusMode ? '' : 'lg:grid-cols-2'}`}>
        {visibleTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggleComplete={isFocusMode ? undefined : onToggleComplete}
            compact={isFocusMode}
          />
        ))}
      </div>
    </div>
  )
}

export default Tasks