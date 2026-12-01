import { afterEach, describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { Hero } from './Hero'

const respond = (body: unknown, status = 200) => vi.fn(async () => new Response(JSON.stringify(body), { status }))

afterEach(() => vi.unstubAllGlobals())

describe('Hero (bento)', () => {
  it('leads with the name and roles', () => {
    vi.stubGlobal('fetch', respond({ public_repos: 12 }))
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1, name: 'John Anthony S. Besañez' })).toBeInTheDocument()
    expect(screen.getByText(/Full-stack Developer/)).toBeInTheDocument()
  })

  it('has a GGJ tile that opens the Chroma project page', () => {
    vi.stubGlobal('fetch', respond({ public_repos: 12 }))
    render(<Hero />)
    const ggj = screen.getByRole('link', { name: /GGJ 2026/ })
    expect(ggj).toHaveAttribute('href', '/My-Portfolio/projects/chroma')
    expect(ggj).toHaveTextContent(/Champion/)
    expect(ggj).toHaveTextContent(/People’s Choice/)
  })

  it('has an internships tile pointing to the contact form', () => {
    vi.stubGlobal('fetch', respond({ public_repos: 12 }))
    render(<Hero />)
    expect(screen.getByText(/Open to internships/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Let’s talk/ })).toHaveAttribute('href', '#contact')
  })

  it('has a résumé download tile', () => {
    vi.stubGlobal('fetch', respond({ public_repos: 12 }))
    render(<Hero />)
    const dl = screen.getByRole('link', { name: /Résumé/ })
    expect(dl).toHaveAttribute('download')
    expect(dl).toHaveAttribute('href', '/My-Portfolio/files/John-Anthony-Besanez-Resume.pdf')
  })

  it('shows the live public repo count once GitHub answers', async () => {
    vi.stubGlobal('fetch', respond({ public_repos: 23 }))
    render(<Hero />)
    const tile = screen.getByRole('link', { name: /on GitHub/ })
    expect(tile).toHaveAttribute('href', 'https://github.com/johannn07')
    expect(await within(tile).findByText('23')).toBeInTheDocument()
  })

  it('keeps the GitHub tile useful when the API fails', async () => {
    vi.stubGlobal('fetch', respond({}, 403))
    render(<Hero />)
    const tile = screen.getByRole('link', { name: /on GitHub/ })
    expect(await within(tile).findByText('@johannn07')).toBeInTheDocument()
  })

  it('shows the local time in Cebu', () => {
    vi.stubGlobal('fetch', respond({ public_repos: 12 }))
    render(<Hero />)
    expect(screen.getByText(/in Cebu/)).toBeInTheDocument()
    expect(screen.getByText(/^\d{1,2}:\d{2} [AP]M$/)).toBeInTheDocument()
  })

  it('serves the profile photo in several sizes', () => {
    vi.stubGlobal('fetch', respond({ public_repos: 12 }))
    render(<Hero />)
    const img = screen.getByRole('img', { name: /in glasses/ })
    expect(img.getAttribute('srcset')).toContain('/My-Portfolio/profile/me-480.webp 480w')
    expect(img).toHaveAttribute('sizes')
  })
})
