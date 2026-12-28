import type { TaskStatus } from '@shared/types'

const LABELS: Record<TaskStatus, string> = {
  todo: 'To do',
  'in-progress': 'In progress',
  done: 'Done'
}

export function StatusBadge({ status }: { status: TaskStatus }): React.JSX.Element {
  return <span className={`badge badge--${status}`}>{LABELS[status]}</span>
}
