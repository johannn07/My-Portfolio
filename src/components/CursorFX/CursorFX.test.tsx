import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render } from '@testing-library/react'
import { CursorFX } from './CursorFX'

// jsdom has no canvas; the effect layer must cope with a null context.
beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

const pointer = (fine: boolean) =>
  vi.stubGlobal('matchMedia', (q: string) => ({
    matches: q.includes('pointer: fine') ? fine : false,
    addEventListener() {},
    removeEventListener() {},
  }))

describe('CursorFX', () => {
  it('renders nothing on touch screens', () => {
    pointer(false)
    const { container } = render(<CursorFX />)
    expect(container).toBeEmptyDOMElement()
  })

  it('shows the hovered element’s label beside the pointer, and hides it elsewhere', () => {
    pointer(true)
    const { container } = render(
      <>
        <CursorFX />
        <a href="/p" data-cursor="View">
          <span>card</span>
        </a>
        <p>plain</p>
      </>,
    )
    const label = container.querySelector('[data-cursor-label]')!
    expect(label).toHaveAttribute('aria-hidden', 'true')
    expect(label).toHaveAttribute('data-visible', 'false')

    act(() => {
      fireEvent.pointerOver(container.querySelector('a span')!, { pointerType: 'mouse' })
    })
    expect(label).toHaveTextContent('View')
    expect(label).toHaveAttribute('data-visible', 'true')

    act(() => {
      fireEvent.pointerOver(container.querySelector('p')!, { pointerType: 'mouse' })
    })
    expect(label).toHaveAttribute('data-visible', 'false')
  })
})
