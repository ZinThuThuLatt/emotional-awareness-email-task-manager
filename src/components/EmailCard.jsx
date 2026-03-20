function EmailCard({ email, onToggleRead, compact = false }) {
  const priorityStyles = {
    High: 'bg-rose-100 text-rose-700',
    Medium: 'bg-amber-100 text-amber-700',
    Low: 'bg-emerald-100 text-emerald-700',
  }

  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${
        compact ? 'p-4' : 'p-5'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className={`mt-2 h-2.5 w-2.5 rounded-full ${
              email.unread ? 'bg-blue-500' : 'bg-slate-300'
            }`}
          />

          <div>
            <p className="text-sm font-semibold text-slate-800">{email.sender}</p>
            <h3
              className={`mt-1 ${
                compact ? 'text-sm' : 'text-base'
              } ${
                email.unread
                  ? 'font-semibold text-slate-800'
                  : 'font-medium text-slate-600'
              }`}
            >
              {email.subject}
            </h3>
            <p className={`leading-6 text-slate-500 ${compact ? 'mt-1 text-sm' : 'mt-2 text-sm'}`}>
              {email.preview}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end gap-2">
          <span className="text-xs text-slate-400">{email.time}</span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              priorityStyles[email.priority]
            }`}
          >
            {email.priority}
          </span>
        </div>
      </div>

      {onToggleRead && !compact && (
        <div className="mt-5">
          <button
            onClick={() => onToggleRead(email.id)}
            className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            Mark as {email.unread ? 'Read' : 'Unread'}
          </button>
        </div>
      )}
    </div>
  )
}

export default EmailCard