import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { GitHubRepos } from './GitHubRepos'

const json = (status: number, body: unknown) =>
  (async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch

const api = [
  { name: 'ReelTime', description: 'From API', language: 'HTML', stargazers_count: 2, html_url: 'https://github.com/johannn07/ReelTime', pushed_at: '2026-10-01T00:00:00Z', fork: false },
  { name: 'studdy-system', description: null, language: 'JavaScript', stargazers_count: 0, html_url: 'https://github.com/johannn07/studdy-system', pushed_at: '2026-09-01T00:00:00Z', fork: true },
  { name: 'some-other-repo', description: 'Not featured', language: 'C', stargazers_count: 9, html_url: 'https://github.com/johannn07/some-other-repo', pushed_at: '2026-11-01T00:00:00Z', fork: false },
]

const titles = () => screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)

describe('GitHubRepos', () => {
  it('shows only the four featured repos, in order, with live language and stars', async () => {
    render(<GitHubRepos user="johannn07" fetchImpl={json(200, api)} />)
    expect(screen.getByRole('status')).toHaveTextContent('Loading live stats…')
    expect((await screen.findAllByText('HTML'))[0]).toBeInTheDocument()
    expect(titles()).toEqual(['Studdy', 'Know to Grow', 'ReelTime', 'Event QR Check-in'])
    expect(screen.queryByText('Not featured')).not.toBeInTheDocument()

    const studdy = screen.getByRole('link', { name: /Studdy/ })
    expect(studdy).toHaveAttribute('href', 'https://github.com/johannn07/studdy-system')
    const reeltime = screen.getByRole('heading', { name: 'ReelTime' }).closest('li')!
    expect(within(reeltime).getByText('2')).toBeInTheDocument()
  })

  it('still shows the featured repos when the API fails, with a note and profile link', async () => {
    render(<GitHubRepos user="johannn07" fetchImpl={json(403, { message: 'rate limit' })} />)
    expect(await screen.findByText(/Couldn’t load live stats right now\./)).toBeInTheDocument()
    expect(titles()).toEqual(['Studdy', 'Know to Grow', 'ReelTime', 'Event QR Check-in'])
    expect(screen.getByRole('link', { name: /Know to Grow/ })).toHaveAttribute(
      'href',
      'https://github.com/johannn07/know-to-grow',
    )
    expect(screen.getByRole('link', { name: /View My GitHub Profile/ })).toHaveAttribute(
      'href',
      'https://github.com/johannn07',
    )
  })

  it('gives up on a stalled request and keeps the cards', async () => {
    const stalled = ((_url: string, init?: RequestInit) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')))
      })) as unknown as typeof fetch
    render(<GitHubRepos user="johannn07" fetchImpl={stalled} timeoutMs={50} />)
    expect(await screen.findByText(/Couldn’t load live stats right now\./)).toBeInTheDocument()
    expect(titles()).toHaveLength(4)
  })

  it('runs the repo cards in a self-scrolling row', () => {
    const { container } = render(<GitHubRepos user="johannn07" fetchImpl={json(200, [])} />)
    expect(screen.getByRole('list', { name: 'GitHub repositories' })).toBeInTheDocument()
    expect(container.querySelector('[data-autoscroll]')).not.toBeNull()
  })

  it('announces status politely', () => {
    render(<GitHubRepos user="johannn07" fetchImpl={json(200, [])} />)
    expect(screen.getByRole('status')).toHaveAttribute('aria-live', 'polite')
  })
})
