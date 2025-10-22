import type { Evidence, Severity } from '@inkmeter/schemas'
import type { ParsedChunk } from '../parser/index.js'
import type { RetrieverIndex } from '../retriever/index.js'

export interface AgentContext {
  docId: string
  rubricId: string
  enableRag: boolean
  chunks: ParsedChunk[]
  retriever?: RetrieverIndex
}

export interface AgentFinding {
  dimension: string
  severity: Severity
  summary: string
  evidence: Evidence[]
  suggestion?: string
}

export const runAgents = async (_context: AgentContext): Promise<AgentFinding[]> => {
  // Placeholder until the agent pipeline is implemented in milestone 2.
  return []
}
