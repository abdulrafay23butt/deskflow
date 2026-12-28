import type { ReactNode } from 'react'
import { FlowTag, type FlowTagProps } from './FlowTag'

interface CardProps {
  title?: string
  action?: ReactNode
  flow?: FlowTagProps // shows where this card's data comes from
  children: ReactNode
}

export function Card({ title, action, flow, children }: CardProps): React.JSX.Element {
  return (
    <section className="card">
      {(title || action) && (
        <header className="card-header">
          <h2 className="card-title">{title}</h2>
          {action}
        </header>
      )}
      <div className="card-body">{children}</div>
      {flow && (
        <footer className="card-footer">
          <FlowTag {...flow} />
        </footer>
      )}
    </section>
  )
}
