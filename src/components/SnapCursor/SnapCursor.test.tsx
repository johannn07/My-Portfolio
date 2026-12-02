import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render } from '@testing-library/react'
import { SnapCursor } from './SnapCursor'

const pointer = (fine: boolean) =>
  vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('pointer: fine') ? fine : false, addEventListener() {}, removeEventListener() {} }))
const root = document.documentElement

afterEach(() => vi.unstubAllGlobals())

describe('SnapCursor', () => {
  it('does nothing on touch screens', () => {
    pointer(false)
    render(<SnapCursor />)
    expect(document.querySelector('[data-snap-dot]')).toBeNull()
    expect(root).not.toHaveAttribute('data-snap-cursor')
  })

  it('swaps the pointer for a dot that follows it, and a ring that wraps clickable things', () => {
    pointer(true)
    const { container, unmount } = render(
      <>
        <SnapCursor />
        <a href="/x" id="link" style={{ borderRadius: '8px' }}>
          link
        </a>
        <p id="text">text</p>
      </>,
    )
    expect(root).toHaveAttribute('data-snap-cursor')
    const dot = document.querySelector('[data-snap-dot]') as HTMLElement
    const ring = document.querySelector('[data-snap-ring]') as HTMLElement

    act(() => fireEvent.pointerMove(window, { pointerType: 'mouse', clientX: 40, clientY: 50 }))
    expect(dot.style.transform).toContain('40px, 50px')
    expect(ring).toHaveAttribute('data-snapped', 'false')

    act(() => fireEvent.pointerOver(container.querySelector('#link')!, { pointerType: 'mouse' }))
    expect(ring).toHaveAttribute('data-snapped', 'true')

    act(() => fireEvent.pointerOver(container.querySelector('#text')!, { pointerType: 'mouse' }))
    expect(ring).toHaveAttribute('data-snapped', 'false')

    unmount()
    expect(root).not.toHaveAttribute('data-snap-cursor')
  })

  it('wraps the marked card, not just the small link inside it', () => {
    pointer(true)
    const { container } = render(
      <>
        <SnapCursor />
        <div data-snap id="card">
          <a href="/repo" id="title">Repo</a>
          <p>desc</p>
        </div>
      </>,
    )
    const card = container.querySelector('#card') as HTMLElement
    card.getBoundingClientRect = () => ({ left: 10, top: 20, width: 300, height: 150, right: 310, bottom: 170, x: 10, y: 20, toJSON() {} })
    act(() => fireEvent.pointerOver(container.querySelector('#title')!, { pointerType: 'mouse' }))
    const ring = document.querySelector('[data-snap-ring]') as HTMLElement
    expect(ring.style.width).toBe('312px') // 300 + 6px padding each side
    expect(ring.style.height).toBe('162px')
  })
})
