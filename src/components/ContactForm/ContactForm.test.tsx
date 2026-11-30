import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ContactForm } from './ContactForm'
import { ToastProvider } from '../Toast/Toast'

const setup = () => {
  const user = userEvent.setup()
  render(
    <ToastProvider>
      <ContactForm />
    </ToastProvider>,
  )
  return user
}

describe('ContactForm', () => {
  it('shows inline errors on an empty submit and focuses the first invalid field', async () => {
    const user = setup()
    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    const name = screen.getByLabelText('Name')
    expect(name).toHaveAttribute('aria-invalid', 'true')
    expect(name).toHaveFocus()
    expect(name).toHaveAccessibleDescription('Please enter your name.')
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription(
      'Please enter a valid email, like name@example.com.',
    )
    expect(screen.getByLabelText('Message')).toHaveAccessibleDescription('Please write at least 10 characters.')
    expect(screen.queryByText(/Your message was sent/)).not.toBeInTheDocument()
  })

  it('shows a success alert and clears the form on a valid submit', async () => {
    const user = setup()
    await user.type(screen.getByLabelText('Name'), 'Ana')
    await user.type(screen.getByLabelText('Email'), 'ana@example.com')
    await user.type(screen.getByLabelText('Message'), 'Hello there, nice site!')
    await user.click(screen.getByRole('button', { name: /Send Message/ }))

    expect(await screen.findByText('Thanks, Ana! Your message was sent.')).toBeInTheDocument()
    expect(screen.getByLabelText('Name')).toHaveValue('')
    expect(screen.getByLabelText('Email')).toHaveValue('')
    expect(screen.getByLabelText('Message')).toHaveValue('')
  })

  it('uses proper input types and autocomplete', () => {
    setup()
    expect(screen.getByLabelText('Name')).toHaveAttribute('autocomplete', 'name')
    expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email')
    expect(screen.getByLabelText('Email')).toHaveAttribute('autocomplete', 'email')
    expect(screen.getByLabelText('Email')).toHaveAttribute('spellcheck', 'false')
  })
})
