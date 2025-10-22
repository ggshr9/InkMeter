import { cn } from '../lib/utils.js'

interface ScoreCardProps {
  label: string
  value: number
  total?: number
  accent?: 'brand' | 'warning' | 'danger'
}

const accentClass: Record<NonNullable<ScoreCardProps['accent']>, string> = {
  brand: 'border-brand/40 text-brand',
  warning: 'border-amber-200 text-amber-600',
  danger: 'border-rose-200 text-rose-600'
}

export function ScoreCard({ label, value, total = 10, accent = 'brand' }: ScoreCardProps) {
  return (
    <div className="card p-5 shadow-s transition-transform hover:-translate-y-0.5">
      <div className="text-xs uppercase tracking-wide text-fg-muted">{label}</div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-3xl font-semibold">{value.toFixed(1)}</span>
        <span className={cn('rounded-full border px-2 py-0.5 text-xs font-medium', accentClass[accent])}>
          / {total}
        </span>
      </div>
    </div>
  )
}
