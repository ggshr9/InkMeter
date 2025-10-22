import type { Issue } from '@inkmeter/schemas'
import { cn } from '../lib/utils.js'

interface ScriptReaderProps {
  issues: Issue[]
}

export function ScriptReader({ issues }: ScriptReaderProps) {
  if (!issues.length) {
    return (
      <div className="card p-6 text-sm text-fg-muted shadow-s">
        No issues reported yet.
      </div>
    )
  }

  return (
    <div className="card p-6 shadow-s">
      <h3 className="text-lg font-semibold">Script Evidence Anchors</h3>
      <div className="mt-5 space-y-6 text-sm leading-relaxed text-fg-muted">
        {issues.map((issue) => {
          const scene = issue.evidence.at(0)?.scene
          const lineRange = issue.evidence.at(0)?.line_range
          return (
            <section
              key={`${issue.id}-${scene ?? 'na'}`}
              id={scene ? `scene-${scene}` : undefined}
              className={cn('rounded-xl border border-border-subtle bg-bg-elevated/60 p-4 shadow-s')}
            >
              <header className="flex items-center justify-between gap-2">
                <div className="text-xs font-semibold uppercase tracking-wide text-fg-muted">
                  {scene ? `Scene ${scene}` : 'Scene TBD'}
                </div>
                {lineRange ? (
                  <span className="text-xs text-fg-muted">Lines {lineRange}</span>
                ) : null}
              </header>
              <p className="mt-3 text-sm text-fg-primary">{issue.summary}</p>
              {issue.evidence.at(0)?.quote ? (
                <blockquote className="mt-3 rounded-lg border border-border-subtle bg-bg-elevated/80 p-3 text-xs italic text-fg-muted">
                  {issue.evidence[0].quote}
                </blockquote>
              ) : null}
              {issue.suggestion ? (
                <p className="mt-3 text-xs text-fg-muted">Suggested fix: {issue.suggestion}</p>
              ) : null}
            </section>
          )
        })}
      </div>
    </div>
  )
}
