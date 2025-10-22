import { promises as fs } from 'node:fs'
import path from 'node:path'
import { EvalReportSchema, type EvalReport } from '@inkmeter/schemas'
import { env } from '../config/env.js'

const reportStore = new Map<string, EvalReport>()
let sampleCache: EvalReport | null = null

const loadSample = async (): Promise<EvalReport> => {
  if (sampleCache) {
    return sampleCache
  }
  const samplePath = env.sampleReportPath
    ? path.resolve(env.sampleReportPath)
    : path.resolve(process.cwd(), 'samples', 'report.json')
  const raw = await fs.readFile(samplePath, 'utf-8')
  const data = JSON.parse(raw)
  sampleCache = EvalReportSchema.parse(data)
  return sampleCache
}

export const saveReport = (taskId: string, report: EvalReport) => {
  reportStore.set(taskId, report)
}

export const resolveReport = async (taskId: string): Promise<EvalReport | null> => {
  if (reportStore.has(taskId)) {
    return reportStore.get(taskId) ?? null
  }
  const sample = await loadSample()
  if (taskId === 'eval_demo_001') {
    return sample
  }
  return null
}

export const seedDemoReport = async (taskId: string) => {
  const sample = await loadSample()
  saveReport(taskId, sample)
}
