import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { TechStack } from './TechStack'
import { techStack } from '../../content/techStack'

describe('TechStack', () => {
  it('renders one heading per group and one item per technology', () => {
    const { container } = render(<TechStack />)
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(
      techStack.map((g) => g.group),
    )
    const total = techStack.reduce((n, g) => n + g.items.length, 0)
    expect(screen.getAllByRole('listitem')).toHaveLength(total)
    for (const svg of container.querySelectorAll('svg')) expect(svg).toHaveAttribute('aria-hidden', 'true')
  })
})
