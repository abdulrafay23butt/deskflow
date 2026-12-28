import type { ReactNode } from 'react'
import { FlowTag, type FlowTagProps } from './FlowTag'

interface StatCardProps {
  label: string
  value: string
  hint?: string
  flow: FlowTagProps
  children?: ReactNode // optional visual (chart, progress bar)
}

export function StatCard({ label, value, hint, flow, children }: StatCardProps): React.JSX.Element {
  return (
    <section className="card stat-card">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
      {hint && <span className="stat-hint">{hint}</span>}
      <div className="stat-visual">{children}</div>
      <FlowTag {...flow} />
    </section>
  )
}
