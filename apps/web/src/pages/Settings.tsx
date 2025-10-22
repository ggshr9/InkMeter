import { useState } from 'react'
import { cn } from '../lib/utils.js'

export default function SettingsPage() {
  const [enableRag, setEnableRag] = useState(false)
  const [preferredLocale, setPreferredLocale] = useState<'en' | 'zh'>('zh')

  return (
    <div className="space-y-6">
      <section className="card p-6 shadow-s">
        <h2 className="text-xl font-semibold text-fg-primary">Pipeline</h2>
        <p className="mt-2 text-sm text-fg-muted">
          Configure orchestrator defaults. All changes are local placeholders for milestone 1.
        </p>
        <div className="mt-6 flex flex-col gap-4">
          <label className="flex items-center justify-between gap-4 rounded-xl border border-border-subtle bg-bg-elevated px-4 py-4 shadow-s">
            <div>
              <div className="text-sm font-medium text-fg-primary">Enable RAG</div>
              <p className="text-xs text-fg-muted">
                Toggle to preview retrieval-augmented evaluation flow.
              </p>
            </div>
            <button
              className={cn(
                'relative h-6 w-12 rounded-full border border-border-subtle transition-colors',
                enableRag ? 'bg-brand text-white' : 'bg-bg-elevated text-fg-muted'
              )}
              type="button"
              role="switch"
              aria-checked={enableRag}
              onClick={() => setEnableRag((value) => !value)}
            >
              <span
                className={cn(
                  'absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-white shadow-s transition-transform',
                  enableRag ? 'translate-x-6' : 'translate-x-1'
                )}
              />
            </button>
          </label>

          <label className="flex items-center justify-between gap-4 rounded-xl border border-border-subtle bg-bg-elevated px-4 py-4 shadow-s">
            <div>
              <div className="text-sm font-medium text-fg-primary">Preferred Locale</div>
              <p className="text-xs text-fg-muted">
                Controls report generation language in later milestones.
              </p>
            </div>
            <select
              className="rounded-lg border border-border-subtle bg-bg-default px-3 py-2 text-sm text-fg-primary shadow-s focus:outline-none focus:ring-2 focus:ring-brand/50"
              value={preferredLocale}
              onChange={(event) => setPreferredLocale(event.target.value as 'en' | 'zh')}
            >
              <option value="zh">中文 (zh)</option>
              <option value="en">English (en)</option>
            </select>
          </label>
        </div>
      </section>
    </div>
  )
}
