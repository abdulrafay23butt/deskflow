interface SparklineProps {
  values: number[] // 0-100
}

// A tiny line chart drawn with plain SVG (no chart library needed)
export function Sparkline({ values }: SparklineProps): React.JSX.Element {
  if (values.length < 2) return <div className="sparkline sparkline--empty">Collecting data…</div>

  const step = 100 / (values.length - 1)
  const points = values.map((v, i) => `${i * step},${30 - (v / 100) * 30}`).join(' ')

  return (
    <svg className="sparkline" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden>
      <polyline points={`0,30 ${points} 100,30`} className="sparkline-area" />
      <polyline points={points} className="sparkline-line" />
    </svg>
  )
}
