import { describe, expect, it } from 'vitest'
import { scrollProgress, sectionIndexAt, stickyTop, tiltFor, wrapOffset } from './motion'

describe('scrollProgress', () => {
  it('is 0 at the top, 1 at the bottom, clamped in between', () => {
    expect(scrollProgress(0, 3000, 1000)).toBe(0)
    expect(scrollProgress(1000, 3000, 1000)).toBe(0.5)
    expect(scrollProgress(2000, 3000, 1000)).toBe(1)
    expect(scrollProgress(2500, 3000, 1000)).toBe(1)
    expect(scrollProgress(-50, 3000, 1000)).toBe(0)
  })

  it('is 0 when the page does not scroll', () => {
    expect(scrollProgress(0, 800, 1000)).toBe(0)
  })
})

describe('sectionIndexAt', () => {
  it('returns the last section whose top has been passed', () => {
    const tops = [0, 800, 1600, 2400]
    expect(sectionIndexAt(0, tops)).toBe(0)
    expect(sectionIndexAt(799, tops)).toBe(0)
    expect(sectionIndexAt(800, tops)).toBe(1)
    expect(sectionIndexAt(5000, tops)).toBe(3)
  })

  it('is -1 when there are no sections', () => {
    expect(sectionIndexAt(100, [])).toBe(-1)
  })
})

describe('wrapOffset', () => {
  it('keeps a looping offset inside (-width, 0]', () => {
    expect(wrapOffset(-50, 400)).toBe(-50)
    expect(wrapOffset(-450, 400)).toBe(-50)
    expect(wrapOffset(30, 400)).toBe(-370)
    expect(wrapOffset(0, 400)).toBe(0)
  })

  it('returns 0 for a zero width', () => {
    expect(wrapOffset(-50, 0)).toBe(0)
  })
})

describe('stickyTop', () => {
  it('pins short sections just under the header', () => {
    expect(stickyTop(64, 800, 500)).toBe(64)
  })

  it('lets tall sections scroll until their bottom reaches the screen bottom, then pins', () => {
    expect(stickyTop(64, 800, 1500)).toBe(-700)
  })
})

describe('tiltFor', () => {
  it('gives a stable, small tilt between -2 and 2 degrees', () => {
    const tilts = Array.from({ length: 30 }, (_, i) => tiltFor(i))
    for (const t of tilts) expect(Math.abs(t)).toBeLessThanOrEqual(2)
    expect(tiltFor(3)).toBe(tiltFor(3))
    expect(new Set(tilts).size).toBeGreaterThan(2)
  })
})
