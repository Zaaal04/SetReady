import type { Scene, CastMember } from '../types/callsheet'

// Format time into 12-hour format
export function formatTime(time: string): string {
  if (!time) return 'Not set'

  const [hours, minutes] = time.split(':').map(Number)

  const period = hours >= 12 ? 'PM' : 'AM'
  const hour = hours % 12 || 12

  return `${hour}:${String(minutes).padStart(2, '0')} ${period}`
}

// Format date into a readable format
export function formatDate(date: string): string {
  if (!date) return 'Date not set'

  return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// Sort scenes chronologically
export function sortScenes(scenes: Scene[]): Scene[] {
  return [...scenes].sort(
    (a, b) => a.time.localeCompare(b.time)
  )
}

// Sort cast chronologically
export function sortCast(cast: CastMember[]): CastMember[] {
  return [...cast].sort(
    (a, b) => a.callTime.localeCompare(b.callTime)
  )
}