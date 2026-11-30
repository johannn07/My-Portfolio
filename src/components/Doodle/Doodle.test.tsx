import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { Doodle } from './Doodle'

describe('Doodle', () => {
  for (const kind of ['underline', 'circle', 'arrow'] as const) {
    it(`draws a decorative ${kind} that animates in when scrolled to`, () => {
      const { container } = render(<Doodle kind={kind} />)
      const svg = container.querySelector('svg')!
      expect(svg).toHaveAttribute('aria-hidden', 'true')
      expect(svg).toHaveAttribute('data-draw')
      const paths = svg.querySelectorAll('path')
      expect(paths.length).toBeGreaterThan(0)
      for (const p of paths) expect(p).toHaveAttribute('pathLength', '1')
    })
  }
})
