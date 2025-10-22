import { FileText, Target } from 'lucide-react'
import { sampleReport } from '../data/sampleReport.js'
import { ScriptReader } from '../components/ScriptReader.js'

export default function DocumentDetailPage() {
  const { doc_meta: meta } = sampleReport
  const scoreEntries = Object.entries(sampleReport.scores) as Array<
    [keyof typeof sampleReport.scores, number]
  >

  return (
    <div className="flex flex-col gap-8">
      <section className="card p-6 shadow-m">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-fg-muted">
              <FileText className="h-4 w-4" />
              Document Overview
            </div>
            <h2 className="mt-2 text-2xl font-semibold text-fg-primary">{meta.title}</h2>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-fg-muted">
            <div className="rounded-xl border border-border-subtle bg-bg-elevated px-4 py-3 text-center shadow-s">
              <div className="text-xs uppercase tracking-wide text-fg-muted">Scenes</div>
              <div className="mt-1 text-lg font-semibold text-fg-primary">{meta.scenes ?? '—'}</div>
            </div>
            <div className="rounded-xl border border-border-subtle bg-bg-elevated px-4 py-3 text-center shadow-s">
              <div className="text-xs uppercase tracking-wide text-fg-muted">Words</div>
              <div className="mt-1 text-lg font-semibold text-fg-primary">{meta.words ?? '—'}</div>
            </div>
            <div className="rounded-xl border border-border-subtle bg-bg-elevated px-4 py-3 text-center shadow-s">
              <div className="text-xs uppercase tracking-wide text-fg-muted">Genre</div>
              <div className="mt-1 text-lg font-semibold text-fg-primary">
                {meta.genre?.join(' / ') ?? '—'}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <ScriptReader issues={sampleReport.issues} />
        <aside className="card p-6 text-sm text-fg-muted shadow-s">
          <div className="flex items-center gap-2 text-fg-primary">
            <Target className="h-4 w-4" />
            Rubric Snapshot
          </div>
          <ul className="mt-4 space-y-3">
            {scoreEntries.map(([dimension, score]) => (
              <li key={dimension} className="flex items-center justify-between">
                <span className="capitalize text-fg-muted">{dimension.replace(/_/g, ' ')}</span>
                <span className="text-fg-primary font-semibold">{score.toFixed(1)}</span>
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </div>
  )
}
