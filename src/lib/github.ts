/** The subset of the GitHub REST "list repositories for a user" fields we use. */
export type GitHubRepo = {
  name: string
  description: string | null
  language: string | null
  stargazers_count: number
  html_url: string
  pushed_at: string
  fork: boolean
}

/** A repo picked in src/content/github.ts. Content wins over the API for title/description. */
export type FeaturedRepo = { name: string; title?: string; description?: string }

export type RepoCard = {
  name: string
  title: string
  description: string
  language: string | null
  stars: number | null
  url: string
}

export type FetchReposResult = { ok: true; repos: GitHubRepo[] } | { ok: false; reason: 'rate-limit' | 'not-found' | 'network' }

/**
 * Cards for the featured repos, in the order given. Live API data (language, stars,
 * description) fills in what the content doesn't say; with no API data the cards still render.
 * Forks are allowed here because they were picked by name.
 */
export function mergeFeatured(user: string, featured: FeaturedRepo[], api: GitHubRepo[] | null): RepoCard[] {
  const byName = new Map((api ?? []).map((r) => [r.name.toLowerCase(), r]))
  return featured.map((f) => {
    const live = byName.get(f.name.toLowerCase())
    return {
      name: f.name,
      title: f.title ?? f.name,
      description: f.description ?? live?.description ?? 'No description',
      language: live?.language ?? null,
      stars: live ? live.stargazers_count : null,
      url: live?.html_url ?? `https://github.com/${user}/${f.name}`,
    }
  })
}

export async function fetchRepos(user: string, fetchImpl: typeof fetch = fetch, signal?: AbortSignal): Promise<FetchReposResult> {
  try {
    const res = await fetchImpl(`https://api.github.com/users/${encodeURIComponent(user)}/repos?sort=pushed&per_page=100`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal,
    })
    if (res.status === 403 || res.status === 429) return { ok: false, reason: 'rate-limit' }
    if (res.status === 404) return { ok: false, reason: 'not-found' }
    if (!res.ok) return { ok: false, reason: 'network' }
    return { ok: true, repos: (await res.json()) as GitHubRepo[] }
  } catch {
    return { ok: false, reason: 'network' }
  }
}

/** Public repo count for the hero tile, or null on any failure (the tile then just links out). */
export async function fetchRepoCount(user: string, fetchImpl: typeof fetch = fetch, signal?: AbortSignal): Promise<number | null> {
  try {
    const res = await fetchImpl(`https://api.github.com/users/${encodeURIComponent(user)}`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal,
    })
    if (!res.ok) return null
    const { public_repos } = (await res.json()) as { public_repos?: unknown }
    return typeof public_repos === 'number' ? public_repos : null
  } catch {
    return null
  }
}
