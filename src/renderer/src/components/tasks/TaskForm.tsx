import { useState, type FormEvent } from 'react'

interface TaskFormProps {
  onSubmit: (title: string) => Promise<void>
}

export function TaskForm({ onSubmit }: TaskFormProps): React.JSX.Element {
  const [title, setTitle] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: FormEvent): Promise<void> => {
    e.preventDefault()
    if (!title.trim()) return
    setSubmitting(true)
    await onSubmit(title)
    setTitle('')
    setSubmitting(false)
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="input"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={submitting}
      />
      <button
        className="button button--primary"
        type="submit"
        disabled={submitting || !title.trim()}
      >
        Add task
      </button>
    </form>
  )
}
