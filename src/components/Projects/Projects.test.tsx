import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { Projects } from './Projects'
import { projects } from '../../content/projects'

describe('Projects', () => {
  it('shows the projects in a self-scrolling row with no manual controls', () => {
    const { container } = render(<Projects />)
    const row = screen.getByRole('list', { name: 'Projects' })
    expect(within(row).getAllByRole('listitem')).toHaveLength(projects.length)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(container.querySelector('[data-autoscroll]')).not.toBeNull()
  })

  it('orders Chroma, LaunchUp, CookBook', () => {
    render(<Projects />)
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Chroma',
      'LaunchUp Enhanced',
      'CookBook',
    ])
  })
})
