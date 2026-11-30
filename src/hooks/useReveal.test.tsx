import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { useReveal } from './useReveal'

function Demo() {
  useReveal()
  return (
    <div data-reveal data-testid="block">
      hello
    </div>
  )
}

afterEach(() => {
  vi.unstubAllGlobals()
  document.documentElement.classList.remove('reveal-ready')
})

describe('useReveal', () => {
  it('shows everything immediately when IntersectionObserver is missing', () => {
    vi.stubGlobal('IntersectionObserver', undefined)
    render(<Demo />)
    expect(screen.getByTestId('block')).toHaveClass('is-visible')
    expect(document.documentElement).not.toHaveClass('reveal-ready')
  })

  it('shows everything immediately under prefers-reduced-motion', () => {
    vi.stubGlobal('IntersectionObserver', class {
      observe() {}
      disconnect() {}
      unobserve() {}
    })
    vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('reduce'), addEventListener() {}, removeEventListener() {} }))
    render(<Demo />)
    expect(screen.getByTestId('block')).toHaveClass('is-visible')
  })

  it('reveals an element once it intersects, then stops observing it', () => {
    let callback: IntersectionObserverCallback = () => {}
    const unobserve = vi.fn()
    vi.stubGlobal('IntersectionObserver', class {
      constructor(cb: IntersectionObserverCallback) {
        callback = cb
      }
      observe() {}
      disconnect() {}
      unobserve = unobserve
    })
    vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {} }))
    render(<Demo />)
    const el = screen.getByTestId('block')
    expect(el).not.toHaveClass('is-visible')
    expect(document.documentElement).toHaveClass('reveal-ready')

    callback([{ isIntersecting: true, target: el } as unknown as IntersectionObserverEntry], {} as IntersectionObserver)
    expect(el).toHaveClass('is-visible')
    expect(unobserve).toHaveBeenCalledWith(el)
  })
})
