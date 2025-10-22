import { ArrowUpRight } from 'lucide-react'
import type { Issue } from '@inkmeter/schemas'
import { cn } from '../lib/utils.js'

const severityClass: Record<Issue['severity'], string> = {
  low: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  info: 'bg-sky-50 text-sky-700 border-sky-200',
  medium: 'bg-amber-50 text-amber-700 border-amber-200',
  high: 'bg-rose-50 text-rose-700 border-rose-200',
  critical: 'bg-red-50 text-red-700 border-red-200'
}

interface IssueCardProps {
  issue: Issue
}

export function IssueCard({ issue }: IssueCardProps) {
  const primaryEvidence = issue.evidence.at(0)
  const anchor = primaryEvidence?.scene ? `scene-${primaryEvidence.scene}` : undefined
  const excerpt = primaryEvidence?.quote ?? primaryEvidence?.line_range

  return (
    <article className="card flex h-full flex-col gap-4 p-5 shadow-s">
      <header className="flex items-start justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-wide text-fg-muted">{issue.dimension}</div>
          <h3 className="mt-1 text-lg font-semibold">{issue.summary}</h3>
        </div>
        <span
          className={cn(
            'badge border px-3 py-1 text-xs font-medium uppercase tracking-wide',
            severityClass[issue.severity]
          )}
        >
          {issue.severity}
        </span>
      </header>
      {excerpt ? <p className="text-sm text-fg-muted">{excerpt}</p> : null}
      {issue.suggestion ? <p className="text-sm text-fg-muted">{issue.suggestion}</p> : null}
      {anchor ? (
        <div className="mt-auto">
          <a
            className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium text-white brand-gradient shadow-s transition-transform hover:-translate-y-0.5"
            href={`#${anchor}`}
          >
            Jump to Script
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      ) : null}
    </article>
  )
}
