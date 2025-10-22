import type { Curves } from '@inkmeter/schemas'

interface CurvesPanelProps {
  curves: Curves
}

const colors = ['var(--chart-line1)', 'var(--chart-line2)', 'var(--chart-line3)']

type CurveSeries = [number, number][]

export function CurvesPanel({ curves }: CurvesPanelProps) {
  const entries = Object.entries(curves) as Array<[string, CurveSeries]>
  if (!entries.length) {
    return null
  }

  return (
    <div className="card p-6 shadow-s">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-lg font-semibold">Curves</h3>
        <span className="text-xs uppercase tracking-wide text-fg-muted">Tension · Sentiment</span>
      </div>
      <div className="mt-6 h-60">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <rect x="0" y="0" width="100" height="100" fill="var(--bg-elevated)" rx="12" />
          <g stroke="rgba(11, 18, 32, 0.08)" strokeWidth="0.6">
            {[0, 20, 40, 60, 80, 100].map((y) => (
              <line key={y} x1="0" x2="100" y1={y} y2={y} />
            ))}
          </g>
          {entries.map(([label, points], index) => {
            const color = colors[index % colors.length]
            if (!points.length) {
              return null
            }
            const lastPoint = points[points.length - 1]
            const path = points
              .map(([x, y], idx) => {
                const px = (x / (lastPoint?.[0] || 1)) * 100
                const py = 100 - y * 100
                return `${idx === 0 ? 'M' : 'L'} ${px.toFixed(2)} ${py.toFixed(2)}`
              })
              .join(' ')
            return <path key={label} d={path} fill="none" stroke={color} strokeWidth={2} />
          })}
        </svg>
      </div>
      <div className="mt-4 flex gap-4 text-xs text-fg-muted">
        {entries.map(([label], index) => (
          <div key={label} className="flex items-center gap-2">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ background: colors[index % colors.length] as string }}
            />
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}
