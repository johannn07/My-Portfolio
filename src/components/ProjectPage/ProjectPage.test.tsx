import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { ProjectPage } from './ProjectPage'

describe('ProjectPage', () => {
  it('shows the full project details', () => {
    render(<ProjectPage slug="launchup" />)
    expect(screen.getByRole('heading', { level: 1, name: 'LaunchUp Enhanced' })).toBeInTheDocument()
    expect(screen.getByText(/Full-stack Developer/)).toHaveTextContent('Capstone project')
    expect(screen.getByText(/startup readiness evaluation platform/)).toBeInTheDocument()
    expect(screen.getByText(/RAG pipeline/)).toBeInTheDocument()
    const tech = screen.getByRole('list', { name: 'Tech used' })
    expect(within(tech).getByText('SvelteKit')).toBeInTheDocument()
    for (const name of [/Live Demo/, /Source Code/]) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('target', '_blank')
    }
    expect(screen.getByRole('link', { name: /All Projects/ })).toHaveAttribute('href', '/My-Portfolio/#projects')
  })

  it('puts the Chroma trailer first in the media carousel, then the screenshots', () => {
    const { container } = render(<ProjectPage slug="chroma" />)
    const carousel = screen.getByRole('region', { name: 'Chroma media' })
    const video = carousel.querySelector('video')!
    expect(video).toHaveAttribute('src', '/My-Portfolio/projects/chroma-trailer.mp4')
    expect(video).toHaveAttribute('controls')
    expect(video).toHaveAttribute('preload', 'none')
    expect(within(carousel).getAllByRole('img')).toHaveLength(6)
    expect(screen.getAllByRole('button', { name: /Show slide \d of 7/ })).toHaveLength(7)
    expect(container.querySelector('[data-slide="0"] video')).not.toBeNull()
    expect(screen.getByText('Champion')).toBeInTheDocument()
  })

  it('shows the paused-demo notice and no live link for CookBook', () => {
    render(<ProjectPage slug="cookbook" />)
    expect(screen.getByText(/Live demo paused/)).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Live Demo/ })).not.toBeInTheDocument()
  })

  it('has a previous-project link on the left and a next-project link on the right', () => {
    render(<ProjectPage slug="launchup" />)
    expect(screen.getByRole('link', { name: /Previous project.*Chroma/ })).toHaveAttribute(
      'href',
      '/My-Portfolio/projects/chroma',
    )
    expect(screen.getByRole('link', { name: /Next project.*CookBook/ })).toHaveAttribute(
      'href',
      '/My-Portfolio/projects/cookbook',
    )
  })

  it('handles an unknown project', () => {
    render(<ProjectPage slug="nope" />)
    expect(screen.getByRole('heading', { level: 1, name: 'Project not found' })).toBeInTheDocument()
  })
})
