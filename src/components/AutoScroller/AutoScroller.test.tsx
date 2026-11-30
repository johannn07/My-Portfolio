import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { AutoScroller } from './AutoScroller'

const items = ['One', 'Two', 'Three'].map((t) => ({ key: t, node: <a href={`#${t}`}>{t}</a> }))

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
})
