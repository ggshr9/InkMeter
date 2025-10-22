import type { MiddlewareHandler } from 'hono'
import type { StatusCode } from 'hono/utils/http-status'

interface ErrorWithStatus extends Error {
  status?: number
  details?: unknown
}

export const errorHandler: MiddlewareHandler = async (c, next) => {
  try {
    await next()
  } catch (error) {
    const err = error as ErrorWithStatus
    const status = err.status && err.status >= 100 && err.status < 600 ? err.status : 500
    const payload = {
      error: err.message || 'Internal Server Error',
      details: err.details
    }
    if (status >= 500) {
      console.error('[api] unhandled error', err)
    }
    c.status(status as StatusCode)
    return c.json(payload)
  }
}
