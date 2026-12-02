import { describe, expect, it } from 'vitest'
import { cursorLabelFor, sparkBurst, stepParticles, targetKind, trailPoints, type Particle } from './cursor'

describe('cursorLabelFor', () => {
  const html = (s: string) => {
    document.body.innerHTML = s
    return document.body
  }

  it('uses the nearest data-cursor label', () => {
    const root = html('<div data-cursor="Next"><a href="/x"><span id="t">hi</span></a></div>')
    expect(cursorLabelFor(root.querySelector('#t'))).toBe('Next')
  })

  it('labels download links "Download" without markup', () => {
    const root = html('<a href="/cv.pdf" download><svg id="t"></svg></a>')
    expect(cursorLabelFor(root.querySelector('#t'))).toBe('Download')
  })

  it('returns null elsewhere, and an empty data-cursor switches the label off', () => {
    const root = html('<p id="a">text</p><div data-cursor="View"><div data-cursor=""><b id="b">x</b></div></div>')
    expect(cursorLabelFor(root.querySelector('#a'))).toBeNull()
    expect(cursorLabelFor(root.querySelector('#b'))).toBeNull()
    expect(cursorLabelFor(null)).toBeNull()
  })
})

describe('trailPoints', () => {
  it('fills a fast move with evenly spaced points so the trail has no gaps', () => {
    expect(trailPoints({ x: 0, y: 0 }, { x: 30, y: 0 }, 10)).toEqual([
      { x: 10, y: 0 },
      { x: 20, y: 0 },
      { x: 30, y: 0 },
    ])
  })

  it('returns nothing for a move shorter than the spacing', () => {
    expect(trailPoints({ x: 0, y: 0 }, { x: 4, y: 3 }, 10)).toEqual([])
  })
})

describe('sparkBurst', () => {
  it('fires `count` pixels outward in different directions from the click', () => {
    const ps = sparkBurst(100, 50, 8, () => 0.5)
    expect(ps).toHaveLength(8)
    for (const p of ps) {
      expect(p.x).toBe(100)
      expect(p.y).toBe(50)
      expect(Math.hypot(p.vx, p.vy)).toBeGreaterThan(0)
    }
    const angles = new Set(ps.map((p) => Math.atan2(p.vy, p.vx).toFixed(2)))
    expect(angles.size).toBe(8)
  })
})

describe('stepParticles', () => {
  const p = (over: Partial<Particle> = {}): Particle => ({ x: 0, y: 0, vx: 0, vy: 0, age: 0, life: 400, size: 4, ...over })

  it('moves particles by velocity and ages them', () => {
    const [moved] = stepParticles([p({ vx: 0.1, vy: -0.2 })], 100)
    expect(moved.x).toBeCloseTo(10)
    expect(moved.y).toBeLessThan(0) // still rising, though gravity has started to pull
    expect(moved.age).toBe(100)
  })

  it('drops particles that have lived out their life', () => {
    expect(stepParticles([p({ age: 350 }), p()], 100)).toHaveLength(1)
  })
})

describe('targetKind', () => {
  it('tells text fields, clickable things and everything else apart', () => {
    document.body.innerHTML =
      '<p id="p">x</p><a href="/" id="a"><span id="s">y</span></a><button id="b">z</button><input id="i"><textarea id="t"></textarea><div data-cursor="View"><i id="v">c</i></div>'
    const k = (id: string) => targetKind(document.querySelector(`#${id}`))
    expect(k('p')).toBe('default')
    expect(k('s')).toBe('link')
    expect(k('b')).toBe('link')
    expect(k('v')).toBe('link')
    expect(k('i')).toBe('text')
    expect(k('t')).toBe('text')
    expect(targetKind(null)).toBe('default')
  })
})
