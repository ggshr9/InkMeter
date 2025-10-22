import { performance } from 'node:perf_hooks'
import type { MiddlewareHandler } from 'hono'

export const requestLogger: MiddlewareHandler = async (c, next) => {
  const start = performance.now()
  await next()
  const duration = performance.now() - start
  const { method, path } = c.req
  console.log(
    JSON.stringify({
      app: 'inkmeter-api',
      method,
      path,
      status: c.res.status,
      duration_ms: Number(duration.toFixed(2))
    })
  )
}
