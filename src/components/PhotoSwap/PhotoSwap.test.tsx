import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PhotoSwap } from './PhotoSwap'

const me = { src: 'profile/me.webp', label: 'Me', alt: 'Photo A' }
const stillMe = { src: 'profile/still-me.webp', label: 'Still Me', alt: 'Photo B' }

describe('PhotoSwap', () => {
  it('shows the first photo with its label, and swaps on click', async () => {
    const user = userEvent.setup()
    render(<PhotoSwap photos={[me, stillMe]} />)

    expect(screen.getByRole('img', { name: 'Photo A' })).toBeVisible()
    expect(screen.getByText('Me')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Photo A. Show next photo: Still Me' }))

    expect(screen.getByRole('img', { name: 'Photo B' })).toBeInTheDocument()
    expect(screen.queryByRole('img', { name: 'Photo A' })).not.toBeInTheDocument()
    expect(screen.getByText('Still Me')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Photo B. Show next photo: Me' })).toBeInTheDocument()
  })

  it('renders no button when there is only one photo', () => {
    render(<PhotoSwap photos={[me]} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Photo A' })).toBeInTheDocument()
  })
})
