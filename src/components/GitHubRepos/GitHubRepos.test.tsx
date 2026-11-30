import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { GitHubRepos } from './GitHubRepos'

const json = (status: number, body: unknown) =>
  (async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch

const sample = {
  name: 'ReelTime',
  description: 'Movie reservations',
  language: 'HTML',
  stargazers_count: 2,
  html_url: 'https://github.com/johannn07/ReelTime',
  pushed_at: '2026-10-01T00:00:00Z',
  fork: false,
}

describe('GitHubRepos', () => {
  it('shows loading, then repo cards', async () => {
    render(<GitHubRepos user="johannn07" fetchImpl={json(200, [sample])} />)
    expect(screen.getByRole('status')).toHaveTextContent('Loading repositories…')
    expect(await screen.findByRole('link', { name: /ReelTime/ })).toHaveAttribute(
      'href',
      'https://github.com/johannn07/ReelTime',
    )
    expect(screen.getByText('Movie reservations')).toBeInTheDocument()
  })

  it('shows a fallback with a profile link when the API fails', async () => {
    render(<GitHubRepos user="johannn07" fetchImpl={json(403, { message: 'rate limit' })} />)
    expect(await screen.findByText("Couldn’t load repositories right now.")).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /View My GitHub Profile/ })).toHaveAttribute(
      'href',
      'https://github.com/johannn07',
    )
  })

  it('says so when there are no other repos', async () => {
    render(<GitHubRepos user="johannn07" fetchImpl={json(200, [])} />)
    expect(await screen.findByText('No other public repositories yet.')).toBeInTheDocument()
  })

  it('gives up and shows the fallback when the request stalls', async () => {
    // A fetch that never answers on its own, only rejects when aborted.
    const stalled = ((_url: string, init?: RequestInit) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')))
      })) as unknown as typeof fetch
    render(<GitHubRepos user="johannn07" fetchImpl={stalled} timeoutMs={50} />)
    expect(screen.getByRole('status')).toHaveTextContent('Loading repositories…')
    expect(await screen.findByText('Couldn’t load repositories right now.')).toBeInTheDocument()
  })

  it('announces status politely', () => {
    render(<GitHubRepos user="johannn07" fetchImpl={json(200, [])} />)
    expect(screen.getByRole('status')).toHaveAttribute('aria-live', 'polite')
  })
})
