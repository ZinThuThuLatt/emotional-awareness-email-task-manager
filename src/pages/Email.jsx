import { useState } from 'react'
import EmailCard from '../components/EmailCard'
import PageShell from '../components/ui/PageShell'
import PageHeader from '../components/ui/PageHeader'
import SectionCard from '../components/ui/SectionCard'
import StatusBanner from '../components/ui/StatusBanner'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Textarea from '../components/ui/Textarea'
import Select from '../components/ui/Select'
import InfoPill from '../components/ui/InfoPill'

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

  const unreadCount = emails.filter((email) => email.unread).length

  return (
    <PageShell narrow={isFocusMode}>
      {isFocusMode ? (
        <StatusBanner
          tone="focus"
          eyebrow="Focus Session"
          title="Protected inbox view is active"
          description="Only urgent and unread messages are surfaced so attention stays on what matters most."
          action={
            <Button variant="secondary" onClick={onExitFocusMode}>
              Exit Focus Session
            </Button>
          }
        />
      ) : (
        <PageHeader
          eyebrow="Communication"
          title="Email"
          description="Manage inbox items and compose prototype messages within a calmer, more intentional communication space."
        />
      )}

      {!isFocusMode && (
        <SectionCard
          title="Compose Email"
          description="Create a prototype email entry to simulate the inbox flow used throughout the system."
        >
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
            <Input
              name="sender"
              value={formData.sender}
              onChange={handleChange}
              placeholder="Sender name"
            />

            <Input
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Email subject"
            />

            <Textarea
              name="preview"
              value={formData.preview}
              onChange={handleChange}
              placeholder="Short message preview"
              rows={4}
            />

            <Select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              options={[
                { value: 'High', label: 'High' },
                { value: 'Medium', label: 'Medium' },
                { value: 'Low', label: 'Low' },
              ]}
            />

            <div>
              <Button type="submit">Add Email</Button>
            </div>
          </form>
        </SectionCard>
      )}

      {isFocusMode && (
        <SectionCard
          title="Protected inbox"
          description="Low-priority notifications are reduced during Focus Session to support clearer attention management."
        >
          <p className="text-sm leading-6 text-slate-600">
            This view prioritizes unread and urgent messages while removing less important inbox noise.
          </p>
        </SectionCard>
      )}

      <SectionCard
        title={isFocusMode ? 'Priority Inbox' : 'Inbox'}
        description={
          isFocusMode
            ? 'Only urgent and unread messages remain visible in this simplified inbox view.'
            : 'Your current prototype inbox with message status and priority.'
        }
        action={
          <InfoPill>
            {isFocusMode ? `${visibleEmails.length} visible` : `${unreadCount} unread`}
          </InfoPill>
        }
      >
        <div className="space-y-3">
          {visibleEmails.map((email) => (
            <EmailCard
              key={email.id}
              email={email}
              onToggleRead={isFocusMode ? undefined : onToggleRead}
              compact={isFocusMode}
            />
          ))}
        </div>
      </SectionCard>
    </PageShell>
  )
}

export default Email