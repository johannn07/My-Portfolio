import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { ProjectCard } from './ProjectCard'
import type { Project } from '../../content/types'

const base: Project = {
  slug: 'demo',
  title: 'Demo App',
  role: 'Full-stack Developer',
  context: 'Solo project',
  summary: 'A demo summary.',
  highlights: ['First highlight'],
  tech: ['React'],
  images: ['projects/demo-1.webp'],
  repoUrl: 'https://github.com/x/demo',
  year: 2026,
}

describe('ProjectCard', () => {
  it('shows only the cover, title and role, linking to the project page', () => {
    render(<ProjectCard project={base} />)
    const link = screen.getByRole('link', { name: /Demo App/ })
    expect(link).toHaveAttribute('href', '/My-Portfolio/projects/demo')
    expect(screen.getByRole('heading', { level: 3, name: 'Demo App' })).toBeInTheDocument()
    expect(screen.getByText('Full-stack Developer')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Screenshot of Demo App' })).toHaveAttribute(
      'src',
      '/My-Portfolio/projects/demo-1.webp',
    )
    expect(screen.queryByText('A demo summary.')).not.toBeInTheDocument()
    expect(screen.queryByText('React')).not.toBeInTheDocument()
  })
})

describe('ProjectCard media', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  const shots: Project = { ...base, images: ['projects/demo-1.webp', 'projects/demo-2.webp', 'projects/demo-3.webp'] }
  const trailer: Project = { ...shots, video: 'projects/demo.mp4' }
  const showing = (c: HTMLElement) => c.querySelector('img[data-current="true"]')?.getAttribute('src')

  it('cycles through the screenshots one at a time, every 1.5 s, while it is playing', () => {
    const { container } = render(<ProjectCard project={shots} active playing />)
    expect(showing(container)).toBe('/My-Portfolio/projects/demo-1.webp')
    act(() => vi.advanceTimersByTime(1500))
    expect(showing(container)).toBe('/My-Portfolio/projects/demo-2.webp')
    act(() => vi.advanceTimersByTime(1500))
    expect(showing(container)).toBe('/My-Portfolio/projects/demo-3.webp')
    act(() => vi.advanceTimersByTime(1500))
    expect(showing(container)).toBe('/My-Portfolio/projects/demo-1.webp')
    // Only the visible screenshot is announced.
    expect(screen.getAllByRole('img')).toHaveLength(1)
  })

  it('holds its place while paused, and goes back to the cover once it leaves the spotlight', () => {
    const { container, rerender } = render(<ProjectCard project={shots} active playing />)
    act(() => vi.advanceTimersByTime(1500))
    rerender(<ProjectCard project={shots} active playing={false} />)
    act(() => vi.advanceTimersByTime(6000))
    expect(showing(container)).toBe('/My-Portfolio/projects/demo-2.webp')
    rerender(<ProjectCard project={shots} />)
    expect(showing(container)).toBe('/My-Portfolio/projects/demo-1.webp')
  })

  it('stays on the cover when it is not in the spotlight', () => {
    const { container } = render(<ProjectCard project={shots} />)
    act(() => vi.advanceTimersByTime(6000))
    expect(showing(container)).toBe('/My-Portfolio/projects/demo-1.webp')
    expect(container.querySelector('video')).toBeNull()
  })

  it('plays the trailer muted and inline from the start while in the spotlight, and pauses it after', () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, 'play')
    const pause = vi.spyOn(HTMLMediaElement.prototype, 'pause')
    const { container, rerender } = render(<ProjectCard project={trailer} active playing />)
    const video = container.querySelector('video')!
    expect(video).toHaveAttribute('src', '/My-Portfolio/projects/demo.mp4')
    expect(video.muted).toBe(true)
    expect(video).toHaveAttribute('playsinline')
    expect(play).toHaveBeenCalled()
    rerender(<ProjectCard project={trailer} />)
    expect(pause).toHaveBeenCalled()
  })

  it('reports how long it needs in the spotlight', () => {
    const onDuration = vi.fn()
    render(<ProjectCard project={shots} active playing onDuration={onDuration} />)
    expect(onDuration).toHaveBeenLastCalledWith(4500)

    const onTrailer = vi.fn()
    const { container } = render(<ProjectCard project={trailer} active playing onDuration={onTrailer} />)
    const video = container.querySelector('video')!
    Object.defineProperty(video, 'duration', { value: 15.3 })
    fireEvent(video, new Event('loadedmetadata'))
    expect(onTrailer).toHaveBeenLastCalledWith(15300)
  })
})
