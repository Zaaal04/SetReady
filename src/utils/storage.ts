import type { CallSheet } from '../types/callsheet'

const STORAGE_KEY = 'setready-callsheet'

// Default empty call sheet
export const emptyCallSheet: CallSheet = {
  shoot: {
    date: '',
    location: '',
    callTime: '',
  },
  scenes: [],
  cast: [],
}

// Load saved call sheet
export function loadCallSheet(): CallSheet {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY)

    if (savedData) {
      return JSON.parse(savedData) as CallSheet
    }
  } catch (error) {
    console.error('Unable to load call sheet:', error)
  }

  return emptyCallSheet
}

// Save call sheet
export function saveCallSheet(callSheet: CallSheet): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(callSheet)
    )
  } catch (error) {
    console.error('Unable to save call sheet:', error)
  }
}