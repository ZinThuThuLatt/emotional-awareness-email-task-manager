import { useState } from 'react'
import TaskCard from '../components/TaskCard'
import PageShell from '../components/ui/PageShell'
import PageHeader from '../components/ui/PageHeader'
import SectionCard from '../components/ui/SectionCard'
import StatusBanner from '../components/ui/StatusBanner'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import InfoPill from '../components/ui/InfoPill'

function Tasks({ mode, tasks, onAddTask, onToggleComplete, onExitFocusMode }) {
  const isFocusMode = mode === 'Focus Session'
  const visibleTasks = isFocusMode
    ? tasks.filter((task) => task.priority === 'High')
    : tasks

  const [formData, setFormData] = useState({
    title: '',
    priority: 'Medium',
    due: '',
    category: '',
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

    if (!formData.title.trim() || !formData.due.trim() || !formData.category.trim()) {
      return
    }

    onAddTask({
      title: formData.title,
      priority: formData.priority,
      due: formData.due,
      status: 'Not Started',
      category: formData.category,
    })

    setFormData({
      title: '',
      priority: 'Medium',
      due: '',
      category: '',
    })
  }

  const highPriorityCount = tasks.filter((task) => task.priority === 'High').length

  return (
    <PageShell narrow={isFocusMode}>
      {isFocusMode ? (
        <StatusBanner
          tone="focus"
          eyebrow="Focus Session"
          title="Priority task view is active"
          description="Only high-priority tasks are shown so you can keep attention on the most important work."
          action={
            <Button variant="secondary" onClick={onExitFocusMode}>
              Exit Focus Session
            </Button>
          }
        />
      ) : (
        <PageHeader
          eyebrow="Task Management"
          title="Tasks"
          description="Create, review, and complete work items while keeping priorities clear and manageable."
        />
      )}

      {!isFocusMode && (
        <SectionCard
          title="Create New Task"
          description="Add a task with a title, category, due time, and priority so it can appear in your productivity workflow."
        >
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Task title"
            />

            <Input
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="Category"
            />

            <Input
              name="due"
              value={formData.due}
              onChange={handleChange}
              placeholder="Due date or time"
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

            <div className="md:col-span-2">
              <Button type="submit">Add Task</Button>
            </div>
          </form>
        </SectionCard>
      )}

      {isFocusMode && (
        <SectionCard
          title="Protected task list"
          description="Non-urgent tasks are hidden during Focus Session to reduce overload and support priority-directed work."
        >
          <p className="text-sm leading-6 text-slate-600">
            This view keeps only your most important tasks visible while the rest of the workspace stays quieter.
          </p>
        </SectionCard>
      )}

      <SectionCard
        title={isFocusMode ? 'Priority Tasks' : 'All Tasks'}
        description={
          isFocusMode
            ? 'Only high-priority tasks are shown in this reduced-distraction view.'
            : 'Your current tasks across all categories and priorities.'
        }
        action={
          <InfoPill>
            {isFocusMode ? `${visibleTasks.length} visible` : `${highPriorityCount} high-priority`}
          </InfoPill>
        }
      >
        <div className={`grid grid-cols-1 gap-4 ${isFocusMode ? '' : 'lg:grid-cols-2'}`}>
          {visibleTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggleComplete={isFocusMode ? undefined : onToggleComplete}
              compact={isFocusMode}
            />
          ))}
        </div>
      </SectionCard>
    </PageShell>
  )
}

export default Tasks