function TaskCard({ task, onToggleComplete, compact = false }) {
  const priorityStyles = {
    High: 'bg-rose-100 text-rose-700',
    Medium: 'bg-amber-100 text-amber-700',
    Low: 'bg-emerald-100 text-emerald-700',
  }

  const statusStyles = {
    Completed: 'text-emerald-600',
    'In Progress': 'text-amber-600',
    Pending: 'text-slate-600',
    'Not Started': 'text-slate-600',
  }

  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${
        compact ? 'p-4' : 'p-5'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3
            className={`font-semibold ${
              compact ? 'text-base' : 'text-lg'
            } ${
              task.status === 'Completed'
                ? 'text-slate-400 line-through'
                : 'text-slate-800'
            }`}
          >
            {task.title}
          </h3>
          <p className="mt-1 text-sm text-slate-500">{task.category}</p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            priorityStyles[task.priority]
          }`}
        >
          {task.priority}
        </span>
      </div>

      <div className={`grid grid-cols-2 gap-3 text-sm ${compact ? 'mt-3' : 'mt-4'}`}>
        <div>
          <p className="text-slate-400">Due</p>
          <p className="font-medium text-slate-700">{task.due}</p>
        </div>

        <div>
          <p className="text-slate-400">Status</p>
          <p className={`font-medium ${statusStyles[task.status] || 'text-slate-700'}`}>
            {task.status}
          </p>
        </div>
      </div>

      {onToggleComplete && !compact && (
        <div className="mt-5">
          <button
            onClick={() => onToggleComplete(task.id)}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition ${
              task.status === 'Completed'
                ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                : 'bg-slate-800 text-white hover:bg-slate-700'
            }`}
          >
            {task.status === 'Completed' ? 'Mark as Active' : 'Mark as Completed'}
          </button>
        </div>
      )}
    </div>
  )
}

export default TaskCard