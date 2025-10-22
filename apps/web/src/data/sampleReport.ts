import rawReport from '@inkmeter/samples/report.json' with { type: 'json' }
import { EvalReportSchema, type EvalReport } from '@inkmeter/schemas'

export const sampleReport: EvalReport = EvalReportSchema.parse(rawReport)
