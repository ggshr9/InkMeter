import { Hono } from 'hono'
import { HealthResponseSchema } from '@inkmeter/schemas'

const bootTime = Date.now()

export const health = new Hono()

health.get('/', (c) => {
  const response = HealthResponseSchema.parse({
    status: 'ok',
    uptime: (Date.now() - bootTime) / 1000,
    timestamp: new Date().toISOString()
  })
  return c.json(response)
})
