import { useState } from 'react'
import type { TaskStatus } from '@shared/types'
import { PageHeader } from '../components/layout/PageHeader'
import { TaskForm } from '../components/tasks/TaskForm'
import { TaskList } from '../components/tasks/TaskList'
import { Card } from '../components/ui/Card'
import { useTasks } from '../hooks/useTasks'

type Filter = 'all' | TaskStatus

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'todo', label: 'To do' },
  { id: 'in-progress', label: 'In progress' },
  { id: 'done', label: 'Done' }
]

export function TasksPage(): React.JSX.Element {
  const { tasks, loading, error, createTask, updateStatus, deleteTask } = useTasks()
  const [filter, setFilter] = useState<Filter>('all')

  const visible = filter === 'all' ? tasks : tasks.filter((t) => t.status === filter)

  return (
    <>
      <PageHeader
        title="Tasks"
        subtitle="Every change is sent to the backend and saved to a JSON file on disk"
      />

      <Card flow={{ kind: 'invoke', channel: 'tasks:create · tasks:update-status · tasks:delete' }}>
        <TaskForm onSubmit={createTask} />

        <div className="tabs">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              className={`tab ${filter === f.id ? 'tab--active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
              <span className="tab-count">
                {f.id === 'all' ? tasks.length : tasks.filter((t) => t.status === f.id).length}
              </span>
            </button>
          ))}
        </div>

        {error && <p className="error">{error}</p>}
        {loading ? (
          <p className="empty">Loading…</p>
        ) : (
          <TaskList tasks={visible} onStatusChange={updateStatus} onDelete={deleteTask} />
        )}
      </Card>
    </>
  )
}
