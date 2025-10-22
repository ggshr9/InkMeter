import { Hono } from 'hono'
import { zValidator } from '@hono/zod-validator'
import { IngestRequestSchema, IngestResponseSchema } from '@inkmeter/schemas'
import { parseDocument } from '../modules/parser/index.js'
import { storeDocument } from '../services/documents.js'

export const ingest = new Hono()

ingest.post('/', zValidator('json', IngestRequestSchema), (c) => {
  const payload = c.req.valid('json')
  const result = parseDocument({ title: payload.title, content: payload.content })
  storeDocument(result)
  const response = IngestResponseSchema.parse({
    doc_id: result.docId,
    scenes: result.scenes,
    words: result.words,
    entities: result.entities
  })
  return c.json(response)
})
