import { randomUUID } from 'node:crypto'

export interface ParsedChunk {
  id: string
  scene: number
  text: string
}

export interface ParseResult {
  docId: string
  title: string
  scenes: number
  words: number
  entities: string[]
  chunks: ParsedChunk[]
}

const SCENE_MARKERS = [/^(INT\.|EXT\.)/i, /^scene\s+\d+/i, /^#\s*scene/i]

const isSceneMarker = (line: string) => SCENE_MARKERS.some((regex) => regex.test(line.trim()))

const tokenize = (content: string) => content.split(/\s+/u).filter(Boolean)

const detectEntities = (content: string) => {
  const entities = new Set<string>()
  const latinMatches = content.match(/\b[A-Z][A-Z]+(?:\s+[A-Z][A-Z]+)?\b/g)
  if (latinMatches) {
    latinMatches.forEach((match) => {
      if (match.length >= 2) {
        entities.add(match)
      }
    })
  }
  const hanMatches = content.match(/[\u4e00-\u9fff]{2,4}/g)
  if (hanMatches) {
    hanMatches.forEach((match) => {
      if (match.length >= 2) {
        entities.add(match)
      }
    })
  }
  return Array.from(entities).slice(0, 10)
}

export const parseDocument = (input: { title: string; content: string }): ParseResult => {
  const { content, title } = input
  const lines = content.split(/\r?\n/)
  const chunks: ParsedChunk[] = []
  let currentScene = 0
  let buffer: string[] = []

  for (const line of lines) {
    if (isSceneMarker(line)) {
      if (buffer.length) {
        chunks.push({ id: randomUUID(), scene: currentScene, text: buffer.join('\n').trim() })
        buffer = []
      }
      currentScene += 1
    }
    buffer.push(line)
  }

  if (buffer.length) {
    chunks.push({ id: randomUUID(), scene: currentScene || 1, text: buffer.join('\n').trim() })
  }

  const scenes = Math.max(currentScene, chunks.length, 1)
  const words = tokenize(content).length
  const entities = detectEntities(content)

  return {
    docId: randomUUID(),
    title,
    scenes,
    words,
    entities,
    chunks
  }
}
