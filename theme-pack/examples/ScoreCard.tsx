import React from 'react'
type Props = { label: string; score: number; total?: number }
export default function ScoreCard({ label, score, total = 10 }: Props) {
  return (
    <div className="card p-4">
      <div className="text-xs uppercase tracking-wide text-fg-muted">{label}</div>
      <div className="mt-1 flex items-end gap-2">
        <div className="text-3xl font-semibold">{score.toFixed(1)}</div>
        <div className="text-xs text-fg-muted">/{total}</div>
      </div>
    </div>
  )
}
