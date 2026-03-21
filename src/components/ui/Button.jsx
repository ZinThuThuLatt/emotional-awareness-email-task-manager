function Button({
  children,
  variant = 'primary',
  onClick,
  type = 'button',
  className = '',
}) {
  const variants = {
    primary:
      'bg-slate-900 text-white hover:bg-slate-800 border border-slate-900 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 dark:border-slate-100',
    secondary:
      'bg-white text-slate-700 hover:bg-slate-50 border border-slate-300 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:border-slate-700',
    focus:
      'bg-emerald-600 text-white hover:bg-emerald-500 border border-emerald-600',
    soft:
      'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:border-slate-700',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-2xl px-5 py-3 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-slate-500 ${variants[variant] || variants.primary} ${className}`}
    >
      {children}
    </button>
  )
}

export default Button