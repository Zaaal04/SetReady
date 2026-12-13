import type { Scene } from '../types/callsheet'

export function parseScenes(text: string) {
  const scenes: Scene[] = []
  const invalidLines: string[] = []

  const lines = text.split('\n')

  const pattern =
    /^([01]\d|2[0-3]):([0-5]\d)\s*[-–—]\s*Scene\s+([a-zA-Z0-9]+)\s*[-–—]\s*(.+)$/i

  for (const line of lines) {
    const trimmed = line.trim()

    if (!trimmed) continue

    const match = trimmed.match(pattern)

    if (match && match[4].trim()) {
      scenes.push({
        id: crypto.randomUUID(),
        sceneNumber: match[3],
        description: match[4].trim(),
        time: `${match[1]}:${match[2]}`,
      })
    } else {
      invalidLines.push(trimmed)
    }
  }

  return { scenes, invalidLines }
}