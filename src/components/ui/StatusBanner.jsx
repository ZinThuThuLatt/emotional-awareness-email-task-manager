function StatusBanner({
  tone = 'neutral',
  eyebrow,
  title,
  description,
  action,
}) {
  const toneStyles = {
    neutral: 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900',
    focus: 'border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30',
    warning: 'border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/30',
    break: 'border-sky-200 bg-sky-50 dark:border-sky-900 dark:bg-sky-950/30',
  }

  const eyebrowStyles = {
    neutral: 'text-slate-600 dark:text-slate-400',
    focus: 'text-emerald-700 dark:text-emerald-400',
    warning: 'text-amber-700 dark:text-amber-400',
    break: 'text-sky-700 dark:text-sky-400',
  }

  return (
    <section
      className={`rounded-3xl border p-6 shadow-sm ${toneStyles[tone] || toneStyles.neutral}`}
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="max-w-3xl">
          {eyebrow && (
            <p
              className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                eyebrowStyles[tone] || eyebrowStyles.neutral
              }`}
            >
              {eyebrow}
            </p>
          )}

          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {title}
          </h2>

          {description && (
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300 md:text-base">
              {description}
            </p>
          )}
        </div>

        {action && <div className="shrink-0">{action}</div>}
      </div>
    </section>
  )
}

export default StatusBanner