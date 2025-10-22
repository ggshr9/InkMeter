import type { ParseResult } from '../modules/parser/index.js'

const documents = new Map<string, ParseResult>()

export const storeDocument = (result: ParseResult): ParseResult => {
  documents.set(result.docId, result)
  return result
}

export const getDocument = (docId: string): ParseResult | undefined => {
  return documents.get(docId)
}
