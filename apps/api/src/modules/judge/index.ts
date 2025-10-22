import { randomUUID } from 'node:crypto'
import { IssueSchema, type EvalReport, type Issue } from '@inkmeter/schemas'
import type { AgentFinding } from '../agents/index.js'

const toIssue = (finding: AgentFinding): Issue =>
  IssueSchema.parse({
    id: `AGENT-${randomUUID()}`,
    dimension: finding.dimension,
    severity: finding.severity,
    summary: finding.summary,
    evidence: finding.evidence,
    suggestion: finding.suggestion
  })

export const applyJudge = (report: EvalReport, findings: AgentFinding[]): EvalReport => {
  if (!findings.length) {
    return report
  }

  const judgedIssues = findings.map(toIssue)
  return {
    ...report,
    issues: [...report.issues, ...judgedIssues]
  }
}
