import type { CallSheet } from '../types/callsheet'

// Generate a shareable URL
export function generateShareLink(callSheet: CallSheet): string {
  const data = JSON.stringify(callSheet)

  const url = new URL(window.location.href)

  url.search = ''
  url.hash = new URLSearchParams({ sheet: data }).toString()

  return url.toString()
}

// Read call sheet data from a shared URL
export function getSharedCallSheet(): CallSheet | null {
  try {
    const params = new URLSearchParams(
      window.location.hash.slice(1)
    )

    const data = params.get('sheet')

    if (!data) return null

    const parsed = JSON.parse(data)

    if (
      !parsed?.shoot ||
      typeof parsed.shoot.date !== 'string' ||
      typeof parsed.shoot.location !== 'string' ||
      typeof parsed.shoot.callTime !== 'string' ||
      !Array.isArray(parsed.scenes) ||
      !Array.isArray(parsed.cast)
    ) {
      return null
    }

    if (!parsed.scenes.every((scene: unknown) => {
      if (!scene || typeof scene !== 'object') return false
      const s = scene as Record<string, unknown>

      return ['id', 'sceneNumber', 'description', 'time']
        .every((key) => typeof s[key] === 'string')
    })) return null

    if (!parsed.cast.every((member: unknown) => {
      if (!member || typeof member !== 'object') return false
      const m = member as Record<string, unknown>

      return ['id', 'name', 'character', 'callTime']
        .every((key) => typeof m[key] === 'string')
    })) return null

    return parsed as CallSheet

  } catch (error) {
    console.error('Invalid shared call sheet:', error)
    return null
  }
}