import { IPC } from '@shared/ipc-channels'
import type { TaskStatus } from '@shared/types'
import { PageHeader } from '../components/layout/PageHeader'
import { Card } from '../components/ui/Card'
import { ProgressBar } from '../components/ui/ProgressBar'
import { Sparkline } from '../components/ui/Sparkline'
import { StatCard } from '../components/ui/StatCard'
import { StatusBadge } from '../components/ui/StatusBadge'
import { useSystemStats } from '../hooks/useSystemStats'
import { useTasks } from '../hooks/useTasks'
import { formatBytes, formatUptime } from '../utils/format'

interface DashboardPageProps {
  onViewTasks: () => void
}

const BREAKDOWN: { status: TaskStatus; label: string; tone: 'accent' | 'warning' | 'success' }[] = [
  { status: 'todo', label: 'To do', tone: 'accent' },
  { status: 'in-progress', label: 'In progress', tone: 'warning' },
  { status: 'done', label: 'Done', tone: 'success' }
]

export function DashboardPage({ onViewTasks }: DashboardPageProps): React.JSX.Element {
  const { stats, cpuHistory } = useSystemStats() // pushed from backend
  const { tasks } = useTasks() // requested from backend

  const doneCount = tasks.filter((t) => t.status === 'done').length
  const donePercent = tasks.length ? (doneCount / tasks.length) * 100 : 0

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Live data from your computer and your saved tasks" />

      <div className="stat-grid">
        <StatCard
          label="CPU usage"
          value={stats ? `${stats.cpuUsage}%` : '—'}
          hint="Last 60 seconds"
          flow={{ kind: 'push', channel: IPC.SYSTEM_STATS }}
        >
          <Sparkline values={cpuHistory} />
        </StatCard>

        <StatCard
          label="Memory"
          value={stats ? `${stats.memory.usedPercent}%` : '—'}
          hint={
            stats
              ? `${formatBytes(stats.memory.used)} of ${formatBytes(stats.memory.total)}`
              : undefined
          }
          flow={{ kind: 'push', channel: IPC.SYSTEM_STATS }}
        >
          <ProgressBar percent={stats?.memory.usedPercent ?? 0} />
        </StatCard>

        <StatCard
          label="System uptime"
          value={stats ? formatUptime(stats.uptime) : '—'}
          hint="Since last restart"
          flow={{ kind: 'push', channel: IPC.SYSTEM_STATS }}
        />

        <StatCard
          label="Tasks completed"
          value={`${doneCount} / ${tasks.length}`}
          hint={`${Math.round(donePercent)}% done`}
          flow={{ kind: 'invoke', channel: IPC.TASKS_LIST }}
        >
          <ProgressBar percent={donePercent} tone="success" />
        </StatCard>
      </div>

      <div className="two-col">
        <Card
          title="Recent tasks"
          action={
            <button className="button button--ghost" onClick={onViewTasks}>
              View all
            </button>
          }
          flow={{ kind: 'invoke', channel: IPC.TASKS_LIST }}
        >
          {tasks.length === 0 ? (
            <p className="empty">No tasks yet.</p>
          ) : (
            <ul className="mini-list">
              {tasks.slice(0, 5).map((task) => (
                <li key={task.id}>
                  <span>{task.title}</span>
                  <StatusBadge status={task.status} />
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Task breakdown" flow={{ kind: 'invoke', channel: IPC.TASKS_LIST }}>
          <div className="breakdown">
            {BREAKDOWN.map(({ status, label, tone }) => {
              const count = tasks.filter((t) => t.status === status).length
              return (
                <div key={status} className="breakdown-row">
                  <div className="breakdown-label">
                    <span>{label}</span>
                    <span className="muted">{count}</span>
                  </div>
                  <ProgressBar
                    percent={tasks.length ? (count / tasks.length) * 100 : 0}
                    tone={tone}
                  />
                </div>
              )
            })}
          </div>
        </Card>
      </div>
    </>
  )
}
