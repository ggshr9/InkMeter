import {
  ApiErrorSchema,
  EvaluateRequestSchema,
  EvaluateResponseSchema,
  HealthResponseSchema,
  IngestRequestSchema,
  IngestResponseSchema,
  ReportParamsSchema,
  ReportResponseSchema,
  type EvaluateRequest,
  type EvaluateResponse,
  type HealthResponse,
  type IngestRequest,
  type IngestResponse,
  type ReportParams,
  type ReportResponse
} from '@inkmeter/schemas'

export interface InkMeterClientOptions {
  baseUrl?: string
  fetchImpl?: typeof fetch
  defaultHeaders?: Record<string, string>
}

export interface RequestOptions {
  signal?: AbortSignal
  headers?: Record<string, string>
}

const DEFAULT_BASE_URL = 'http://localhost:8787'

const mergeHeaders = (base: Record<string, string> = {}, next: Record<string, string> = {}) => ({
  ...base,
  ...next
})

const parseJson = async (response: Response) => {
  const text = await response.text()
  if (!text) {
    return undefined
  }
  try {
    return JSON.parse(text)
  } catch (error) {
    throw new Error('Failed to parse JSON response')
  }
}

const handleError = async (response: Response) => {
  const payload = await parseJson(response)
  const parsed = ApiErrorSchema.safeParse(payload)
  if (parsed.success) {
    const error = new Error(parsed.data.error)
    Object.assign(error, { details: parsed.data.details, status: response.status })
    throw error
  }
  const error = new Error(response.statusText || 'Unknown API error')
  Object.assign(error, { status: response.status, details: payload })
  throw error
}

export const createInkMeterClient = (options: InkMeterClientOptions = {}) => {
  const baseUrl = options.baseUrl ?? DEFAULT_BASE_URL
  const fetchImpl = options.fetchImpl ?? globalThis.fetch

  if (!fetchImpl) {
    throw new Error('No fetch implementation available')
  }

  const baseHeaders: Record<string, string> = mergeHeaders(
    { 'Content-Type': 'application/json' },
    options.defaultHeaders ?? {}
  )

  const request = async <T>(path: string, init: RequestInit, schema: { parse: (value: unknown) => T }) => {
    const url = new URL(path, baseUrl)
    const response = await fetchImpl(url, init)
    if (!response.ok) {
      await handleError(response)
    }
    const payload = await parseJson(response)
    return schema.parse(payload)
  }

  return {
    async ingest(input: IngestRequest, requestOptions: RequestOptions = {}): Promise<IngestResponse> {
      const payload = IngestRequestSchema.parse(input)
      return request<IngestResponse>(
        '/ingest',
        {
          method: 'POST',
          headers: mergeHeaders(baseHeaders, requestOptions.headers),
          body: JSON.stringify(payload),
          signal: requestOptions.signal
        },
        IngestResponseSchema
      )
    },
    async evaluate(input: EvaluateRequest, requestOptions: RequestOptions = {}): Promise<EvaluateResponse> {
      const payload = EvaluateRequestSchema.parse(input)
      return request<EvaluateResponse>(
        '/evaluate',
        {
          method: 'POST',
          headers: mergeHeaders(baseHeaders, requestOptions.headers),
          body: JSON.stringify(payload),
          signal: requestOptions.signal
        },
        EvaluateResponseSchema
      )
    },
    async report(params: ReportParams, requestOptions: RequestOptions = {}): Promise<ReportResponse> {
      const { task_id } = ReportParamsSchema.parse(params)
      return request<ReportResponse>(
        `/report/${task_id}`,
        {
          method: 'GET',
          headers: mergeHeaders(baseHeaders, requestOptions.headers),
          signal: requestOptions.signal
        },
        ReportResponseSchema
      )
    },
    async health(requestOptions: RequestOptions = {}): Promise<HealthResponse> {
      return request<HealthResponse>(
        '/healthz',
        {
          method: 'GET',
          headers: mergeHeaders(baseHeaders, requestOptions.headers),
          signal: requestOptions.signal
        },
        HealthResponseSchema
      )
    }
  }
}

export type InkMeterClient = ReturnType<typeof createInkMeterClient>
