import { serve } from '@hono/node-server'
import { cors } from 'hono/cors'
import { Hono } from 'hono'
import { env } from './config/env.js'
import { errorHandler } from './middleware/error.js'
import { requestLogger } from './middleware/logger.js'
import { evaluate } from './routes/evaluate.js'
import { health } from './routes/health.js'
import { ingest } from './routes/ingest.js'
import { report } from './routes/report.js'
import { seedDemoReport } from './services/report-store.js'

const app = new Hono()

app.use('*', errorHandler)
app.use('*', requestLogger)
app.use('*', cors())

app.route('/ingest', ingest)
app.route('/evaluate', evaluate)
app.route('/report', report)
app.route('/healthz', health)

const port = env.port

seedDemoReport('eval_demo_001').catch((err: unknown) => {
  console.warn('Failed to seed sample report', err)
})

serve({
  fetch: app.fetch,
  port
})

console.log(`InkMeter API ready on http://localhost:${port}`)
