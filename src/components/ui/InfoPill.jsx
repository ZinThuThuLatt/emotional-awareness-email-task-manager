function InfoPill({ children, tone = 'default' }) {
  const tones = {
    default: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    focus: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400',
    warning: 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400',
    break: 'bg-sky-50 text-sky-700 dark:bg-sky-950/30 dark:text-sky-400',
  }

  return (
    <div
      className={`rounded-xl px-3 py-2 text-sm font-medium ${
        tones[tone] || tones.default
      }`}
    >
      {children}
    </div>
  )
}

export default InfoPill