import { z } from 'zod'

export const SeveritySchema = z.enum(['low', 'medium', 'high', 'critical', 'info'])
export type Severity = z.infer<typeof SeveritySchema>

export const EvidenceSchema = z.object({
  scene: z.number().int().nonnegative().optional(),
  beat: z.string().optional(),
  line_range: z.string().optional(),
  quote: z.string().optional()
})
export type Evidence = z.infer<typeof EvidenceSchema>

export const IssueSchema = z.object({
  id: z.string(),
  dimension: z.string(),
  severity: SeveritySchema,
  summary: z.string(),
  evidence: z.array(EvidenceSchema).default([]),
  suggestion: z.string().optional(),
  rewrite_example: z.string().optional()
})
export type Issue = z.infer<typeof IssueSchema>

export const CurvePointSchema = z.tuple([z.number(), z.number()])
export type CurvePoint = z.infer<typeof CurvePointSchema>

export const CurvesSchema = z.record(z.array(CurvePointSchema))
export type Curves = z.infer<typeof CurvesSchema>

export const CharacterMapEntrySchema = z.object({
  name: z.string(),
  arc: z.string().optional(),
  screen_time_ratio: z.number().min(0).max(1).optional()
})
export type CharacterMapEntry = z.infer<typeof CharacterMapEntrySchema>

export const ScoreRecordSchema = z.record(z.number())
export type ScoreRecord = z.infer<typeof ScoreRecordSchema>

export const DocMetaSchema = z.object({
  doc_id: z.string().optional(),
  title: z.string(),
  words: z.number().int().nonnegative().optional(),
  scenes: z.number().int().nonnegative().optional(),
  genre: z.array(z.string()).optional(),
  version: z.string().optional(),
  language: z.string().optional()
})
export type DocMeta = z.infer<typeof DocMetaSchema>

export const EvalReportSchema = z.object({
  doc_meta: DocMetaSchema,
  scores: ScoreRecordSchema,
  issues: z.array(IssueSchema),
  curves: CurvesSchema.default({}),
  character_map: z.array(CharacterMapEntrySchema).default([])
})
export type EvalReport = z.infer<typeof EvalReportSchema>

export const IngestRequestSchema = z.object({
  title: z.string().min(1),
  format: z.string().optional(),
  language: z.string().optional(),
  content: z.string().min(1),
  metadata: z.record(z.unknown()).optional()
})
export type IngestRequest = z.infer<typeof IngestRequestSchema>

export const IngestResponseSchema = z.object({
  doc_id: z.string(),
  scenes: z.number().int().nonnegative(),
  words: z.number().int().nonnegative(),
  entities: z.array(z.string())
})
export type IngestResponse = z.infer<typeof IngestResponseSchema>

export const EvaluateRequestSchema = z.object({
  doc_id: z.string(),
  rubric_id: z.string().default('tv_crime_v1'),
  options: z.object({
    enable_rag: z.boolean().optional(),
    locale: z.string().optional()
  }).optional()
})
export type EvaluateRequest = z.infer<typeof EvaluateRequestSchema>

export const EvaluateResponseSchema = z.object({
  task_id: z.string()
})
export type EvaluateResponse = z.infer<typeof EvaluateResponseSchema>

export const ReportParamsSchema = z.object({
  task_id: z.string()
})
export type ReportParams = z.infer<typeof ReportParamsSchema>

export const ReportResponseSchema = EvalReportSchema
export type ReportResponse = EvalReport

export const HealthResponseSchema = z.object({
  status: z.literal('ok'),
  uptime: z.number(),
  timestamp: z.string()
})
export type HealthResponse = z.infer<typeof HealthResponseSchema>

export const ApiErrorSchema = z.object({
  error: z.string(),
  details: z.unknown().optional()
})
export type ApiError = z.infer<typeof ApiErrorSchema>
