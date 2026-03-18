function Breathing({ mode }) {
  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-800">Breathing</h1>
      <p className="mt-2 text-slate-600">
        Guided breathing support in <span className="font-semibold">{mode}</span> mode.
      </p>

      <div className="p-5 mt-6 bg-white border shadow-sm rounded-2xl border-slate-200">
        <p className="text-sm text-slate-600">
          The breathing animation widget will be built later.
        </p>
      </div>
    </div>
  )
}

export default Breathing