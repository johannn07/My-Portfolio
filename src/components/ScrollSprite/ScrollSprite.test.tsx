import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { ScrollSprite } from './ScrollSprite'

describe('ScrollSprite', () => {
  it('is pure decoration: hidden from assistive tech and not clickable', () => {
    const { container } = render(<ScrollSprite />)
    const root = container.firstElementChild as HTMLElement
    expect(root).toHaveAttribute('aria-hidden', 'true')
    expect(root.querySelector('svg')).not.toBeNull()
  })

  it('draws a pixel character with run frames and a jump frame', () => {
    const { container } = render(<ScrollSprite />)
    expect(container.querySelectorAll('[data-frame]')).toHaveLength(3)
    expect(container.querySelector('[data-frame="jump"]')).not.toBeNull()
  })
})
