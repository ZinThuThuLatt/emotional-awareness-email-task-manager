import { useState } from 'react'
import EmailCard from '../components/EmailCard'

function Email({ mode, emails, onAddEmail, onToggleRead, onExitFocusMode }) {
  const isFocusMode = mode === 'Focus Session'
  const visibleEmails = isFocusMode
    ? emails.filter((email) => email.priority === 'High' || email.unread)
    : emails

  const [formData, setFormData] = useState({
    sender: '',
    subject: '',
    preview: '',
    priority: 'Medium',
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

    if (
      !formData.sender.trim() ||
      !formData.subject.trim() ||
      !formData.preview.trim()
    ) {
      return
    }

    onAddEmail({
      sender: formData.sender,
      subject: formData.subject,
      preview: formData.preview,
      priority: formData.priority,
    })

    setFormData({
      sender: '',
      subject: '',
      preview: '',
      priority: 'Medium',
    })
  }

  return (
    <div className={isFocusMode ? 'max-w-5xl' : ''}>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Email</h1>
          <p className="mt-2 text-slate-600">
            {isFocusMode
              ? 'Focus Session is surfacing only urgent and unread messages.'
              : 'Inbox and composed messages in Work mode.'}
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
          <h2 className="text-xl font-semibold text-slate-800">Compose Email</h2>
          <p className="mt-1 text-sm text-slate-500">
            Create a fake email entry for your prototype inbox.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-4">
            <input
              type="text"
              name="sender"
              value={formData.sender}
              onChange={handleChange}
              placeholder="Sender name"
              className="rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-300"
            />

            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Email subject"
              className="rounded-xl border border-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-300"
            />

            <textarea
              name="preview"
              value={formData.preview}
              onChange={handleChange}
              placeholder="Short message preview"
              rows="4"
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

            <div>
              <button
                type="submit"
                className="rounded-xl bg-slate-800 px-5 py-3 font-medium text-white transition hover:bg-slate-700"
              >
                Add Email
              </button>
            </div>
          </form>
        </section>
      )}

      {isFocusMode && (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-emerald-700">
            Low-priority notifications are hidden while Focus Session is active.
          </p>
        </div>
      )}

      <div className="mt-6 space-y-3">
        {visibleEmails.map((email) => (
          <EmailCard
            key={email.id}
            email={email}
            onToggleRead={isFocusMode ? undefined : onToggleRead}
            compact={isFocusMode}
          />
        ))}
      </div>
    </div>
  )
}

export default Email