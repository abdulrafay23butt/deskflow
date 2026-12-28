import type { Task, TaskStatus } from '@shared/types'
import { formatDate } from '../../utils/format'
import { Icon } from '../ui/Icon'

interface TaskListProps {
  tasks: Task[]
  onStatusChange: (id: string, status: TaskStatus) => void
  onDelete: (id: string) => void
}

export function TaskList({ tasks, onStatusChange, onDelete }: TaskListProps): React.JSX.Element {
  if (tasks.length === 0) return <p className="empty">No tasks here yet.</p>

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id} className={`task-row ${task.status === 'done' ? 'task-row--done' : ''}`}>
          <span className="task-title">{task.title}</span>
          <span className="task-date">{formatDate(task.createdAt)}</span>
          <select
            className={`select select--${task.status}`}
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
          >
            <option value="todo">To do</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
          <button
            className="icon-button"
            onClick={() => onDelete(task.id)}
            aria-label="Delete task"
          >
            <Icon name="trash" size={16} />
          </button>
        </li>
      ))}
    </ul>
  )
}
