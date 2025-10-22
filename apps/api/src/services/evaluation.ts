import { randomUUID } from 'node:crypto'
import { EvaluateRequestSchema, type EvalReport } from '@inkmeter/schemas'
import { env } from '../config/env.js'
import { runAgents } from '../modules/agents/index.js'
import { applyJudge } from '../modules/judge/index.js'
import { buildToyIndex } from '../modules/retriever/index.js'
import { getDocument } from './documents.js'
import { resolveReport, saveReport, seedDemoReport } from './report-store.js'

const clone = <T>(value: T): T => {
  if (typeof structuredClone === 'function') {
    return structuredClone(value)
  }
  return JSON.parse(JSON.stringify(value))
}

const DEMO_TASK_ID = 'eval_demo_001'

export const startEvaluationTask = async (payload: unknown) => {
  const input = EvaluateRequestSchema.parse(payload)
  const document = getDocument(input.doc_id)
  if (!document) {
    const error = new Error(`Document ${input.doc_id} not found`)
    Object.assign(error, { status: 404 })
    throw error
  }

  await seedDemoReport(DEMO_TASK_ID)
  const baseReport = await resolveReport(DEMO_TASK_ID)
  if (!baseReport) {
    throw new Error('Sample report unavailable')
  }

  const enableRag = input.options?.enable_rag ?? env.enableRag
  const retriever = enableRag ? buildToyIndex(document.chunks) : undefined

  const agentFindings = await runAgents({
    docId: document.docId,
    rubricId: input.rubric_id,
    enableRag,
    chunks: document.chunks,
    retriever
  })

  const taskId = `eval_${randomUUID()}`
  const report: EvalReport = applyJudge(
    clone({
      ...baseReport,
      doc_meta: {
        ...baseReport.doc_meta,
        doc_id: document.docId,
        title: document.title,
        scenes: document.scenes,
        words: document.words
      }
    }),
    agentFindings
  )

  saveReport(taskId, report)
  return { taskId }
}
