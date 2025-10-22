import type { ParsedChunk } from '../parser/index.js'

export interface RetrieverIndex {
  chunks: ParsedChunk[]
  vocabulary: Map<string, Set<string>>
}

const tokenize = (text: string) =>
  text
    .toLowerCase()
    .split(/[^a-z0-9\u4e00-\u9fff]+/u)
    .filter(Boolean)

export const buildToyIndex = (chunks: ParsedChunk[]): RetrieverIndex => {
  const vocabulary = new Map<string, Set<string>>()

  for (const chunk of chunks) {
    const terms = new Set(tokenize(chunk.text))
    for (const term of terms) {
      const postings = vocabulary.get(term) ?? new Set<string>()
      postings.add(chunk.id)
      vocabulary.set(term, postings)
    }
  }

  return { chunks, vocabulary }
}

export const retrieveTopChunks = (index: RetrieverIndex, query: string, limit = 5): ParsedChunk[] => {
  const terms = tokenize(query)
  const scoreByChunk = new Map<string, number>()

  for (const term of terms) {
    const postings = index.vocabulary.get(term)
    if (!postings) continue
    for (const chunkId of postings) {
      const score = scoreByChunk.get(chunkId) ?? 0
      scoreByChunk.set(chunkId, score + 1)
    }
  }

  const ranked = Array.from(scoreByChunk.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([chunkId]) => index.chunks.find((chunk) => chunk.id === chunkId))
    .filter((chunk): chunk is ParsedChunk => Boolean(chunk))

  return ranked
}
