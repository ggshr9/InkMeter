import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { EvaluateRequestSchema, EvaluateResponseSchema } from '@inkmeter/schemas'
import { startEvaluationTask } from '../services/evaluation.js'

export const evaluate = new Hono()

evaluate.post('/', zValidator('json', EvaluateRequestSchema), async (c) => {
  const payload = c.req.valid('json')
  const { taskId } = await startEvaluationTask(payload)
  const response = EvaluateResponseSchema.parse({ task_id: taskId })
  return c.json(response)
})
