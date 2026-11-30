import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { Projects } from './Projects'
import { projects } from '../../content/projects'

describe('Projects', () => {
  it('lays the projects out in a scrollable row with arrow buttons', () => {
    render(<Projects />)
    const row = screen.getByRole('list', { name: 'Projects' })
    expect(within(row).getAllByRole('listitem')).toHaveLength(projects.length)
    expect(row).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('button', { name: 'Scroll projects left' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Scroll projects right' })).toBeInTheDocument()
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
