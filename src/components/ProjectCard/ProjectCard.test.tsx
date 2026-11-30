import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { ProjectCard } from './ProjectCard'
import type { Project } from '../../content/types'

const base: Project = {
  slug: 'demo',
  title: 'Demo App',
  role: 'Full-stack Developer',
  context: 'Solo project',
  summary: 'A demo summary.',
  highlights: ['First highlight', 'Second highlight', 'Third highlight'],
  tech: ['React', 'NestJS'],
  images: ['projects/demo-1.webp'],
  liveUrl: 'https://demo.example.com',
  repoUrl: 'https://github.com/x/demo',
  year: 2026,
}

describe('ProjectCard', () => {
  it('renders title, role/context, summary, highlights, tech, cover and links', () => {
    render(<ProjectCard project={base} />)
    expect(screen.getByRole('heading', { level: 3, name: 'Demo App' })).toBeInTheDocument()
    expect(screen.getByText(/Full-stack Developer/)).toHaveTextContent('Solo project')
    expect(screen.getByText('A demo summary.')).toBeInTheDocument()
    for (const h of base.highlights) expect(screen.getByText(h)).toBeInTheDocument()

    const techList = screen.getByRole('list', { name: 'Tech used' })
    expect(within(techList).getAllByRole('listitem').map((li) => li.textContent)).toEqual(['React', 'NestJS'])

    const img = screen.getByRole('img', { name: 'Screenshot of Demo App' })
    expect(img).toHaveAttribute('loading', 'lazy')
    expect(img).toHaveAttribute('width')
    expect(img).toHaveAttribute('height')
    expect(img.getAttribute('src')).toBe('/My-Portfolio/projects/demo-1.webp')

    for (const name of [/Live demo/, /Source code/]) {
      const link = screen.getByRole('link', { name })
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('uses liveLabel and shows award badges', () => {
    render(<ProjectCard project={{ ...base, liveLabel: 'Play', badges: ['Champion'] }} />)
    expect(screen.getByRole('link', { name: /Play/ })).toHaveAttribute('href', 'https://demo.example.com')
    expect(screen.getByText('Champion')).toBeInTheDocument()
  })

  it('omits the live link when there is no liveUrl and shows a notice', () => {
    render(<ProjectCard project={{ ...base, liveUrl: undefined, notice: 'Demo paused.' }} />)
    expect(screen.queryByRole('link', { name: /Live demo/ })).not.toBeInTheDocument()
    expect(screen.getByText('Demo paused.')).toBeInTheDocument()
  })
})
