function PageShell({ children, narrow = false }) {
  return (
    <div className={`w-full ${narrow ? 'max-w-5xl' : 'max-w-7xl'}`}>
      <div className="space-y-8">{children}</div>
    </div>
  )
}

export default PageShell