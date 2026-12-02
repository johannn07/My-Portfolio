import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { Projects } from './Projects'
import { projects } from '../../content/projects'

const current = () => document.querySelector('[data-slide-state="current"] h3')?.textContent

describe('Projects carousel', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('shows one project at a time, starting with Chroma, with no free scrolling', () => {
    const { container } = render(<Projects />)
    expect(current()).toBe('Chroma')
    expect(container.querySelector('[data-autoscroll]')).toBeNull()
    const region = screen.getByRole('region', { name: 'Featured projects' })
    expect(region).toHaveAttribute('aria-roledescription', 'carousel')
  })

  it('exposes each project once; the looping clones are hidden and not focusable', () => {
    const { container } = render(<Projects />)
    const slides = screen.getAllByRole('group')
    expect(slides).toHaveLength(projects.length)
    expect(slides[0]).toHaveAccessibleName(`1 of ${projects.length}`)
    const clones = container.querySelectorAll('[data-clone]')
    expect(clones).toHaveLength(2)
    for (const c of clones) {
      expect(c).toHaveAttribute('aria-hidden', 'true')
      expect(c).not.toHaveAttribute('inert') // inert would swallow clicks on the peeking clone
      expect(c.querySelector('a')).toHaveAttribute('tabindex', '-1')
    }
  })

  it('keeps each project in the spotlight for its trailer or one pass of its screenshots', () => {
    render(<Projects />)
    act(() => vi.advanceTimersByTime(14900))
    expect(current()).toBe('Chroma') // trailer: 15 s until its real length is known
    act(() => vi.advanceTimersByTime(100))
    expect(current()).toBe('LaunchUp Enhanced')
    act(() => vi.advanceTimersByTime(9000)) // 6 screenshots × 1.5 s
    expect(current()).toBe('CookBook')
  })

  it('pauses while hovered', () => {
    render(<Projects />)
    fireEvent.mouseEnter(screen.getByRole('region', { name: 'Featured projects' }))
    act(() => vi.advanceTimersByTime(30000))
    expect(current()).toBe('Chroma')
  })

  it('has a pause button and dots that jump to a project', () => {
    render(<Projects />)
    const dots = screen.getAllByRole('button', { name: /Show project \d of 3/ })
    expect(dots).toHaveLength(3)
    fireEvent.click(dots[2])
    expect(current()).toBe('CookBook')

    const pause = screen.getByRole('button', { name: 'Pause slideshow' })
    fireEvent.click(pause)
    expect(screen.getByRole('button', { name: 'Play slideshow' })).toBeInTheDocument()
    act(() => vi.advanceTimersByTime(30000))
    expect(current()).toBe('CookBook')
  })

  it('clicking the left peek on first load (a clone of the last project) slides back to it', () => {
    const { container } = render(<Projects />)
    fireEvent.click(container.querySelector('[data-slide-state="prev"] a')!)
    act(() => vi.advanceTimersByTime(700)) // the clone snaps to its real twin
    expect(current()).toBe('CookBook')
  })

  it('lists the projects in order: Chroma, LaunchUp, CookBook', () => {
    render(<Projects />)
    const names = screen.getAllByRole('group').map((g) => within(g).getByRole('heading', { level: 3 }).textContent)
    expect(names).toEqual(['Chroma', 'LaunchUp Enhanced', 'CookBook'])
  })
})

describe('Projects carousel timing', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('gives a project picked with a dot its full time, then wraps from the last back to the first', () => {
    render(<Projects />)
    act(() => vi.advanceTimersByTime(3000))
    fireEvent.click(screen.getAllByRole('button', { name: /Show project \d of 3/ })[2])
    act(() => vi.advanceTimersByTime(7000))
    expect(current()).toBe('CookBook') // not cut short by the old timer
    act(() => vi.advanceTimersByTime(500)) // 5 screenshots × 1.5 s after the click → moves on
    act(() => vi.advanceTimersByTime(700)) // the clone snaps to the real first slide
    expect(current()).toBe('Chroma')
    expect(document.querySelector('[data-slide-state="current"]')).not.toHaveAttribute('data-clone')
  })
})

describe('Projects media loading', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('does not load the trailer until the carousel has actually been seen on screen', () => {
    const observers: IntersectionObserverCallback[] = []
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(cb: IntersectionObserverCallback) {
          observers.push(cb)
        }
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    )
    const { container } = render(<Projects />)
    expect(container.querySelector('video')).toBeNull()
    act(() => observers.forEach((cb) => cb([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver)))
    expect(container.querySelector('video')).not.toBeNull()
  })
})
