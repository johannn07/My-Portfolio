import { describe, expect, it } from 'vitest'
import { fetchRepoCount, fetchRepos, mergeFeatured, type GitHubRepo } from './github'

const repo = (name: string, over: Partial<GitHubRepo> = {}): GitHubRepo => ({
  name,
  description: `${name} desc`,
  language: 'TypeScript',
  stargazers_count: 0,
  html_url: `https://github.com/u/${name}`,
  pushed_at: '2026-01-01',
  fork: false,
  ...over,
})

describe('mergeFeatured', () => {
  const featured = [
    { name: 'studdy-system', title: 'Studdy', description: 'Tutoring platform' },
    { name: 'ReelTime' },
  ]

  it('keeps the featured order and enriches from the API (forks allowed, case-insensitive)', () => {
    const cards = mergeFeatured('u', featured, [
      repo('reeltime', { language: 'HTML', stargazers_count: 2, description: 'From API' }),
      repo('studdy-system', { fork: true, language: 'JavaScript', description: null }),
      repo('ignored'),
    ])
    expect(cards).toEqual([
      { name: 'studdy-system', title: 'Studdy', description: 'Tutoring platform', language: 'JavaScript', stars: 0, url: 'https://github.com/u/studdy-system' },
      { name: 'ReelTime', title: 'ReelTime', description: 'From API', language: 'HTML', stars: 2, url: 'https://github.com/u/reeltime' },
    ])
  })

  it('falls back to the content when the API had nothing', () => {
    expect(mergeFeatured('u', featured, null)).toEqual([
      { name: 'studdy-system', title: 'Studdy', description: 'Tutoring platform', language: null, stars: null, url: 'https://github.com/u/studdy-system' },
      { name: 'ReelTime', title: 'ReelTime', description: 'No description', language: null, stars: null, url: 'https://github.com/u/ReelTime' },
    ])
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
      return new Response(JSON.stringify([repo('a')]), { status: 200 })
    }) as unknown as typeof fetch
    const res = await fetchRepos('johannn07', ok)
    expect(called).toBe('https://api.github.com/users/johannn07/repos?sort=pushed&per_page=100')
    expect(res.ok && res.repos[0].name).toBe('a')
  })
})

describe('fetchRepoCount', () => {
  it('reads public_repos from the user endpoint', async () => {
    let called = ''
    const ok = (async (url: string) => {
      called = url
      return new Response(JSON.stringify({ public_repos: 23 }), { status: 200 })
    }) as unknown as typeof fetch
    expect(await fetchRepoCount('johannn07', ok)).toBe(23)
    expect(called).toBe('https://api.github.com/users/johannn07')
  })

  it('returns null on any failure so the tile can fall back', async () => {
    const bad = (async () => new Response('{}', { status: 403 })) as unknown as typeof fetch
    const boom = (async () => {
      throw new TypeError('offline')
    }) as unknown as typeof fetch
    const odd = (async () => new Response(JSON.stringify({ public_repos: 'x' }), { status: 200 })) as unknown as typeof fetch
    expect(await fetchRepoCount('u', bad)).toBeNull()
    expect(await fetchRepoCount('u', boom)).toBeNull()
    expect(await fetchRepoCount('u', odd)).toBeNull()
  })
})
