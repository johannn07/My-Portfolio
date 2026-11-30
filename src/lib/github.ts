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

export type RepoCard = {
  name: string
  description: string
  language: string | null
  stars: number
  url: string
  pushedAt: string
}

export type FetchReposResult = { ok: true; repos: GitHubRepo[] } | { ok: false; reason: 'rate-limit' | 'not-found' | 'network' }

/** Own (non-fork) repos, minus `exclude` (case-insensitive), newest push first, at most `limit`. */
export function toRepoCards(api: GitHubRepo[], { limit = 6, exclude = [] as string[] } = {}): RepoCard[] {
  const skip = new Set(exclude.map((n) => n.toLowerCase()))
  return api
    .filter((r) => !r.fork && !skip.has(r.name.toLowerCase()))
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
    .slice(0, limit)
    .map((r) => ({
      name: r.name,
      description: r.description ?? 'No description',
      language: r.language,
      stars: r.stargazers_count,
      url: r.html_url,
      pushedAt: r.pushed_at,
    }))
}

/** "https://github.com/owner/name" → "name". */
export function repoNameFromUrl(url: string | undefined): string | null {
  const m = url?.match(/github\.com\/[^/]+\/([^/?#]+)/)
  return m ? m[1] : null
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
