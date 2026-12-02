import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, render, screen, within } from '@testing-library/react'
import { AutoScroller } from './AutoScroller'

const items = ['One', 'Two', 'Three'].map((t) => ({ key: t, node: <a href={`#${t}`}>{t}</a> }))

afterEach(() => vi.unstubAllGlobals())

describe('AutoScroller', () => {
  it('exposes each item once to assistive tech, with looping copies hidden and not focusable', () => {
    const { container } = render(<AutoScroller label="Things" items={items} />)
    const list = screen.getByRole('list', { name: 'Things' })
    expect(within(list).getAllByRole('listitem')).toHaveLength(3)
    expect(within(list).getAllByRole('link').map((a) => a.textContent)).toEqual(['One', 'Two', 'Three'])

    const copies = container.querySelectorAll('li[aria-hidden="true"]')
    expect(copies.length).toBe(6)
    for (const li of copies) expect(li).toHaveAttribute('inert')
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
