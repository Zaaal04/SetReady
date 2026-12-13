import { describe, it, expect } from 'vitest'
import {
  formatTime,
  formatDate,
  sortScenes,
  sortCast
} from './helpers'

describe('Time Formatting', () => {

  it('formats morning time correctly', () => {
    expect(formatTime('06:00')).toBe('6:00 AM')
  })

  it('formats afternoon time correctly', () => {
    expect(formatTime('16:30')).toBe('4:30 PM')
  })

  it('formats midnight correctly', () => {
    expect(formatTime('00:00')).toBe('12:00 AM')
  })

  it('formats noon correctly', () => {
    expect(formatTime('12:00')).toBe('12:00 PM')
  })

  it('handles empty time', () => {
    expect(formatTime('')).toBe('Not set')
  })

})

describe('Date Formatting', () => {

  it('formats the shoot date correctly', () => {
    expect(formatDate('2026-12-15'))
      .toBe('Tuesday, 15 December 2026')
  })

  it('handles empty dates', () => {
    expect(formatDate('')).toBe('Date not set')
  })

})

describe('Scene Sorting', () => {

  it('sorts scenes chronologically', () => {

    const scenes = [
      {
        id: '1',
        sceneNumber: '04',
        description: 'Cafe conversation',
        time: '09:30'
      },
      {
        id: '2',
        sceneNumber: '01',
        description: 'Opening sequence',
        time: '07:00'
      }
    ]

    expect(sortScenes(scenes)[0].sceneNumber)
      .toBe('01')
  })

  it('does not modify the original array', () => {

    const scenes = [
      {
        id: '1',
        sceneNumber: '02',
        description: 'Second scene',
        time: '10:00'
      },
      {
        id: '2',
        sceneNumber: '01',
        description: 'First scene',
        time: '07:00'
      }
    ]

    sortScenes(scenes)

    expect(scenes[0].sceneNumber).toBe('02')
  })

  it('handles an empty scene list', () => {
    expect(sortScenes([])).toEqual([])
  })

})

describe('Cast Sorting', () => {

  it('sorts cast members by call time', () => {

    const cast = [
      {
        id: '1',
        name: 'David',
        character: 'Inspector',
        callTime: '08:00'
      },
      {
        id: '2',
        name: 'Arjun',
        character: 'Rahul',
        callTime: '06:00'
      }
    ]

    expect(sortCast(cast)[0].name).toBe('Arjun')
  })

  it('handles an empty cast list', () => {
    expect(sortCast([])).toEqual([])
  })

})