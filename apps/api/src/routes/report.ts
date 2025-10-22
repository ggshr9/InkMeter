import { Hono } from 'hono'
import { ReportParamsSchema, ReportResponseSchema } from '@inkmeter/schemas'
import { resolveReport } from '../services/report-store.js'

export const report = new Hono()

report.get('/:taskId', async (c) => {
  const parseResult = ReportParamsSchema.safeParse({ task_id: c.req.param('taskId') })
  if (!parseResult.success) {
    return c.json({ error: 'Invalid task id' }, 400)
  }
  const data = await resolveReport(parseResult.data.task_id)
  if (!data) {
    return c.json({ error: 'Report not found' }, 404)
  }
  const response = ReportResponseSchema.parse(data)
  return c.json(response)
})
