import { describe, expect, it } from 'vitest'
import { fetchRepos, repoNameFromUrl, toRepoCards, type GitHubRepo } from './github'

const repo = (name: string, pushed: string, over: Partial<GitHubRepo> = {}): GitHubRepo => ({
  name,
  description: `${name} desc`,
  language: 'TypeScript',
  stargazers_count: 0,
  html_url: `https://github.com/u/${name}`,
  pushed_at: pushed,
  fork: false,
  ...over,
})

describe('toRepoCards', () => {
  it('drops forks and excluded names, sorts newest first, keeps the limit', () => {
    const api = [
      repo('forked', '2026-12-01', { fork: true }),
      repo('My-Portfolio', '2026-11-30'),
      repo('launchup', '2026-11-29'),
      ...Array.from({ length: 8 }, (_, i) => repo(`r${i}`, `2026-0${i + 1}-01`)),
    ]
    const cards = toRepoCards(api, { exclude: ['my-portfolio', 'LaunchUp'] })
    expect(cards.map((c) => c.name)).toEqual(['r7', 'r6', 'r5', 'r4', 'r3', 'r2'])
  })

  it('fills a missing description and keeps a missing language as null', () => {
    const [card] = toRepoCards([repo('x', '2026-01-01', { description: null, language: null })])
    expect(card.description).toBe('No description')
    expect(card.language).toBeNull()
  })

  it('returns [] for no repos', () => {
    expect(toRepoCards([])).toEqual([])
  })
})

describe('repoNameFromUrl', () => {
  it('extracts the repo name from a GitHub URL', () => {
    expect(repoNameFromUrl('https://github.com/johannn07/launchup')).toBe('launchup')
    expect(repoNameFromUrl('https://github.com/johannn07/Chroma/')).toBe('Chroma')
    expect(repoNameFromUrl(undefined)).toBeNull()
  })
})

describe('fetchRepos', () => {
  const respond = (status: number, body: unknown = []) =>
    (async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch

  it('maps 403 and 429 to rate-limit', async () => {
    expect(await fetchRepos('u', respond(403))).toEqual({ ok: false, reason: 'rate-limit' })
    expect(await fetchRepos('u', respond(429))).toEqual({ ok: false, reason: 'rate-limit' })
  })

  it('maps 404 to not-found', async () => {
    expect(await fetchRepos('u', respond(404))).toEqual({ ok: false, reason: 'not-found' })
  })

  it('maps a thrown error to network', async () => {
    const boom = (async () => {
      throw new TypeError('Failed to fetch')
    }) as unknown as typeof fetch
    expect(await fetchRepos('u', boom)).toEqual({ ok: false, reason: 'network' })
  })

  it('returns the repos on 200 and calls the right endpoint', async () => {
    let called = ''
    const ok = (async (url: string) => {
      called = url
      return new Response(JSON.stringify([repo('a', '2026-01-01')]), { status: 200 })
    }) as unknown as typeof fetch
    const res = await fetchRepos('johannn07', ok)
    expect(called).toBe('https://api.github.com/users/johannn07/repos?sort=pushed&per_page=100')
    expect(res.ok && res.repos[0].name).toBe('a')
  })
})
