interface ProgressBarProps {
  percent: number
  tone?: 'accent' | 'success' | 'warning'
}

export function ProgressBar({ percent, tone = 'accent' }: ProgressBarProps): React.JSX.Element {
  const clamped = Math.max(0, Math.min(100, percent))
  return (
    <div
      className="progress"
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className={`progress-fill progress-fill--${tone}`} style={{ width: `${clamped}%` }} />
    </div>
  )
}
