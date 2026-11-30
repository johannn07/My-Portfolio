import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ThemeToggle } from './ThemeToggle'

describe('ThemeToggle', () => {
  it('switches the page theme, updates its label, and remembers the choice', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)
    const button = screen.getByRole('button', { name: 'Switch to dark theme' })
    expect(document.documentElement.dataset.theme).toBe('light')

    await user.click(button)

    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(button).toHaveAccessibleName('Switch to light theme')
    expect(localStorage.getItem('theme')).toBe('dark')
  })

  it('starts from a saved preference', () => {
    localStorage.setItem('theme', 'dark')
    render(<ThemeToggle />)
    expect(screen.getByRole('button', { name: 'Switch to light theme' })).toBeInTheDocument()
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
})
