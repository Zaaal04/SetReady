import { describe, it, expect } from 'vitest'
import { parseScenes } from './parser'

describe('Smart Scene Import', () => {

  it('parses a valid scene', () => {

    const result = parseScenes(
      '07:00 - Scene 01 - Opening sequence'
    )

    expect(result.scenes).toHaveLength(1)
    expect(result.scenes[0].sceneNumber).toBe('01')
    expect(result.scenes[0].time).toBe('07:00')
    expect(result.scenes[0].description)
      .toBe('Opening sequence')
  })

  it('parses multiple scenes', () => {

    const result = parseScenes(`
07:00 - Scene 01 - Opening sequence
09:30 - Scene 04 - Cafe conversation
11:30 - Scene 05A - Beachside dialogue
    `)

    expect(result.scenes).toHaveLength(3)
    expect(result.invalidLines).toHaveLength(0)
  })

  it('accepts alphanumeric scene numbers', () => {

    const result = parseScenes(
      '11:30 - Scene 05A - Beachside dialogue'
    )

    expect(result.scenes[0].sceneNumber).toBe('05A')
  })

  it('rejects invalid time', () => {

    const result = parseScenes(
      '25:00 - Scene 01 - Invalid time'
    )

    expect(result.scenes).toHaveLength(0)
    expect(result.invalidLines).toHaveLength(1)
  })

  it('rejects incorrectly formatted text', () => {

    const result = parseScenes(
      'This is not a valid scene'
    )

    expect(result.scenes).toHaveLength(0)
    expect(result.invalidLines).toHaveLength(1)
  })

  it('handles empty input', () => {

    const result = parseScenes('')

    expect(result.scenes).toHaveLength(0)
    expect(result.invalidLines).toHaveLength(0)
  })

  it('ignores blank lines', () => {

    const result = parseScenes(`
07:00 - Scene 01 - Opening sequence

09:30 - Scene 02 - Cafe conversation
    `)

    expect(result.scenes).toHaveLength(2)
    expect(result.invalidLines).toHaveLength(0)
  })

  it('identifies invalid lines in mixed input', () => {

    const result = parseScenes(`
07:00 - Scene 01 - Opening sequence
Invalid scene information
    `)

    expect(result.scenes).toHaveLength(1)
    expect(result.invalidLines).toHaveLength(1)
  })

})