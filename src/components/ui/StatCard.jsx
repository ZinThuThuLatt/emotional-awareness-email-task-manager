function StatCard({
  label,
  value,
  hint,
  tone = 'default',
}) {
  const toneStyles = {
    default: 'bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800',
    focus: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-900',
    warning: 'bg-amber-50 border-amber-200 dark:bg-amber-950/30 dark:border-amber-900',
    break: 'bg-sky-50 border-sky-200 dark:bg-sky-950/30 dark:border-sky-900',
  }

  return (
    <div
      className={`rounded-2xl border p-5 shadow-sm ${
        toneStyles[tone] || toneStyles.default
      }`}
    >
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
        {value}
      </p>
      {hint && (
        <p className="mt-2 text-sm leading-5 text-slate-500 dark:text-slate-400">
          {hint}
        </p>
      )}
    </div>
  )
}

export default StatCard