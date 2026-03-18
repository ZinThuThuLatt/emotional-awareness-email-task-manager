import { useState } from 'react'
import TaskCard from '../components/TaskCard'

function Tasks({ mode, tasks, onAddTask, onToggleComplete }) {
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
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Tasks</h1>
          <p className="mt-2 text-slate-600">
            {isFocusMode
              ? 'Only high-priority tasks are shown to reduce overload during Focus Session.'
              : 'Manage all current tasks in Work mode.'}
          </p>
        </div>
      </div>

      <section className="p-6 mt-6 bg-white border shadow-sm rounded-2xl border-slate-200">
        <h2 className="text-xl font-semibold text-slate-800">Create New Task</h2>
        <p className="mt-1 text-sm text-slate-500">
          Add a new task with a title, priority, due time, and category.
        </p>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 mt-5 md:grid-cols-2">
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Task title"
            className="px-4 py-3 border rounded-xl border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-300"
          />

          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="Category"
            className="px-4 py-3 border rounded-xl border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-300"
          />

          <input
            type="text"
            name="due"
            value={formData.due}
            onChange={handleChange}
            placeholder="Due date or time"
            className="px-4 py-3 border rounded-xl border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-300"
          />

          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="px-4 py-3 border rounded-xl border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-300"
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="px-5 py-3 font-medium text-white transition rounded-xl bg-slate-800 hover:bg-slate-700"
            >
              Add Task
            </button>
          </div>
        </form>
      </section>

      {isFocusMode && (
        <div className="p-4 mt-6 border bg-emerald-50 border-emerald-200 rounded-2xl">
          <p className="text-sm font-medium text-emerald-700">
            Focus Session is hiding non-urgent tasks to reduce cognitive load.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 mt-6 lg:grid-cols-2">
        {visibleTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggleComplete={onToggleComplete}
          />
        ))}
      </div>
    </div>
  )
}

export default Tasks