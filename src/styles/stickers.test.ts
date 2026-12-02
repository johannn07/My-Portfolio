// Guards the sticker hover fixes (tech-stack chips, GitHub cards). Hovering straightens and
// lifts a sticker; without these, its edge can slide out from under a still pointer and the
// hover (and the click) drops — the "sometimes I can't click it" bug. Verified in a real
// browser with a mouse parked on chip edges; jsdom can't hit-test, so this checks the CSS.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const css = readFileSync(resolve(process.cwd(), 'src/styles/global.css'), 'utf8').replace(/\s+/g, ' ')

describe('sticker hover', () => {
  it('keeps an invisible hover margin around a hovered sticker', () => {
    expect(css).toMatch(/\[data-reveal='sticker'\]:hover::before \{ content: ''; position: absolute; inset: -6px;/)
    expect(css).toMatch(/\[data-reveal='sticker'\] \{[^}]*position: relative;/)
  })

  it('reacts to hover straight away instead of waiting for the reveal stagger', () => {
    expect(css).toMatch(/\.reveal-ready \[data-reveal='sticker'\]\.is-visible:hover \{ transition-delay: 0ms; \}/)
  })
})
