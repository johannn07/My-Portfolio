import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Header } from './Header'
import { SECTIONS } from '../Section/sections'

describe('Header', () => {
  it('shows the handle and one link per section', () => {
    render(<Header />)
    expect(screen.getByText('johannn')).toBeInTheDocument()
    const nav = screen.getByRole('navigation', { name: /primary/i })
    const links = within(nav).getAllByRole('link')
    expect(links.map((a) => a.getAttribute('href'))).toEqual(SECTIONS.map((s) => `/My-Portfolio/#${s.id}`))
  })

  it('menu button toggles aria-expanded and a link click closes the menu', async () => {
    const user = userEvent.setup()
    render(<Header />)
    const button = screen.getByRole('button', { name: /menu/i })
    expect(button).toHaveAttribute('aria-controls', 'site-nav')
    expect(button).toHaveAttribute('aria-expanded', 'false')
    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    await user.click(screen.getAllByRole('link', { name: 'Projects' })[0])
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('Header menu keyboard', () => {
  it('Escape closes the menu and puts focus back on the menu button', async () => {
    const user = userEvent.setup()
    render(<Header />)
    const button = screen.getByRole('button', { name: /menu/i })
    await user.click(button)
    screen.getAllByRole('link', { name: 'About' })[0].focus()
    await user.keyboard('{Escape}')
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(button).toHaveFocus()
  })
})
