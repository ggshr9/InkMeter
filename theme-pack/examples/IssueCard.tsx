import React from 'react'
type Props = { dimension: string; severity: 'low'|'medium'|'high'; summary: string; excerpt?: string; onJump?: ()=>void }
export default function IssueCard({ dimension, severity, summary, excerpt, onJump }: Props) {
  return (
    <div className="card p-4">
      <div className="flex items-center justify-between">
        <div className="text-xs uppercase tracking-wide text-fg-muted">{dimension}</div>
        <span className="badge">{severity.toUpperCase()}</span>
      </div>
      <div className="mt-2 font-medium">{summary}</div>
      {excerpt && <p className="mt-1 text-sm text-fg-muted">{excerpt}</p>}
      <button className="mt-3 text-sm brand-gradient px-3 py-1 rounded-full text-white" onClick={onJump}>Jump to Script</button>
    </div>
  )
}
