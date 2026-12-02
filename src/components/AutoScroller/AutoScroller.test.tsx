import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { AutoScroller } from './AutoScroller'

const items = ['One', 'Two', 'Three'].map((t) => ({ key: t, node: <a href={`#${t}`}>{t}</a> }))

afterEach(() => vi.unstubAllGlobals())

describe('AutoScroller', () => {
  it('exposes each item once to assistive tech; the looping copies are hidden and skipped by Tab, but still clickable', () => {
    const onClick = vi.fn((e: MouseEvent) => e.preventDefault())
    const clickable = ['One', 'Two', 'Three'].map((t) => ({ key: t, node: <a href={`#${t}`} onClick={onClick as never}>{t}</a> }))
    const { container } = render(<AutoScroller label="Things" items={clickable} />)
    const list = screen.getByRole('list', { name: 'Things' })
    expect(within(list).getAllByRole('listitem')).toHaveLength(3)
    expect(within(list).getAllByRole('link').map((a) => a.textContent)).toEqual(['One', 'Two', 'Three'])

    const copies = container.querySelectorAll('li[aria-hidden="true"]')
    expect(copies.length).toBe(6)
    for (const li of copies) {
      // Not `inert`: that would also swallow mouse clicks on whichever copy is on screen.
      expect(li).not.toHaveAttribute('inert')
      expect(li.querySelector('a')).toHaveAttribute('tabindex', '-1')
    }
    fireEvent.click(copies[0].querySelector('a')!)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('does not jump when a card is clicked, only when it is reached with the keyboard', () => {
    // Clicking focuses the link. If the row jumped on that focus, the card would move away
    // between mouse-down and mouse-up, and the browser would drop the click.
    render(<AutoScroller label="Things" items={items} />)
    const track = screen.getByRole('list', { name: 'Things' })
    const link = screen.getAllByRole('link')[1]
    const before = track.style.transform
    fireEvent.pointerDown(link, { pointerType: 'mouse' })
    fireEvent.focusIn(link)
    expect(track.style.transform).toBe(before)

    fireEvent.keyDown(window, { key: 'Tab' })
    fireEvent.focusIn(link)
    expect(track.style.transform).not.toBe(before)
  })

  it('has no manual scroll controls (no buttons, no native scrollbar)', () => {
    const { container } = render(<AutoScroller label="Things" items={items} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(container.querySelector('[data-autoscroll]')).not.toBeNull()
  })

  it('only renders the hidden looping copies once the row is near the screen', () => {
    const observers: { cb: IntersectionObserverCallback; opts?: IntersectionObserverInit }[] = []
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(cb: IntersectionObserverCallback, opts?: IntersectionObserverInit) {
          observers.push({ cb, opts })
        }
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    )
    const { container } = render(<AutoScroller label="Things" items={items} />)
    expect(container.querySelectorAll('li[aria-hidden="true"]')).toHaveLength(0)

    const near = observers.find((o) => o.opts?.rootMargin)!
    act(() => near.cb([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver))
    expect(container.querySelectorAll('li[aria-hidden="true"]')).toHaveLength(6)
  })
})
