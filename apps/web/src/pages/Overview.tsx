import { sampleReport } from '../data/sampleReport.js'
import { ScoreCard } from '../components/ScoreCard.js'
import { IssueCard } from '../components/IssueCard.js'
import { CurvesPanel } from '../components/CurvesPanel.js'

export default function OverviewPage() {
  const scores = Object.entries(sampleReport.scores) as Array<
    [keyof typeof sampleReport.scores, number]
  >
  const spotlightIssues = sampleReport.issues.slice(0, 3)

  return (
    <div className="flex flex-col gap-8">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {scores.map(([label, value]) => (
          <ScoreCard key={label} label={label.replace(/_/g, ' ')} value={value} />
        ))}
      </section>

      <section className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="text-xl font-semibold text-fg-primary">Priority Issues</h2>
            <span className="text-xs uppercase tracking-wide text-fg-muted">
              Top {spotlightIssues.length} findings
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {spotlightIssues.map((issue) => (
              <IssueCard key={issue.id} issue={issue} />
            ))}
          </div>
        </div>
        <CurvesPanel curves={sampleReport.curves} />
      </section>
    </div>
  )
}
