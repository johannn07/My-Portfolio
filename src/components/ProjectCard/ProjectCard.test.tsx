import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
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
