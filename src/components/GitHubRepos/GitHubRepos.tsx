import { useEffect, useState } from 'react'
import { FiArrowUpRight, FiGithub, FiStar } from 'react-icons/fi'
import { projects } from '../../content/projects'
import { fetchRepos, repoNameFromUrl, toRepoCards, type RepoCard } from '../../lib/github'
import { Section } from '../Section/Section'
import styles from './GitHubRepos.module.css'

// Repos already featured as projects (and this site's own repo) aren't repeated here.
const EXCLUDE = [
  ...projects.map((p) => repoNameFromUrl(p.repoUrl)).filter((n): n is string => Boolean(n)),
  'My-Portfolio',
  'johannn07',
]

type State = { kind: 'loading' } | { kind: 'error' } | { kind: 'ready'; repos: RepoCard[] }

type Props = { user: string; fetchImpl?: typeof fetch; timeoutMs?: number }

export function GitHubRepos({ user, fetchImpl, timeoutMs = 8000 }: Props) {
  const [state, setState] = useState<State>({ kind: 'loading' })
  const profileUrl = `https://github.com/${user}`

  useEffect(() => {
    const ctrl = new AbortController()
    let unmounted = false
    // A stalled connection shouldn't leave the skeleton spinning forever.
    const timer = setTimeout(() => ctrl.abort(), timeoutMs)
    fetchRepos(user, fetchImpl ?? fetch, ctrl.signal).then((res) => {
      clearTimeout(timer)
      if (unmounted) return
      setState(res.ok ? { kind: 'ready', repos: toRepoCards(res.repos, { exclude: EXCLUDE }) } : { kind: 'error' })
    })
    return () => {
      unmounted = true
      clearTimeout(timer)
      ctrl.abort()
    }
  }, [user, fetchImpl, timeoutMs])

  const status =
    state.kind === 'loading'
      ? 'Loading repositories…'
      : state.kind === 'error'
        ? "Couldn’t load repositories right now."
        : state.repos.length === 0
          ? 'No other public repositories yet.'
          : ''

  return (
    <Section id="github" title="More on GitHub" intro="Other recent public repositories, pulled live from the GitHub API.">
      <p role="status" aria-live="polite" className={status ? styles.status : 'visually-hidden'}>
        {status}
        {state.kind === 'error' && (
          <>
            {' '}
            <a href={profileUrl} target="_blank" rel="noopener noreferrer">
              View My GitHub Profile <FiArrowUpRight aria-hidden="true" />
            </a>
          </>
        )}
      </p>

      {state.kind === 'loading' && (
        <ul className={styles.grid} aria-hidden="true">
          {Array.from({ length: 3 }, (_, i) => (
            <li key={i} className={`${styles.card} ${styles.skeleton}`} />
          ))}
        </ul>
      )}

      {state.kind === 'ready' && state.repos.length > 0 && (
        <ul className={styles.grid}>
          {state.repos.map((r) => (
            <li key={r.name} className={styles.card} data-reveal>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className={styles.cardLink}>
                <span className={styles.name}>
                  <FiGithub aria-hidden="true" /> {r.name}
                </span>
                <FiArrowUpRight aria-hidden="true" className={styles.arrow} />
              </a>
              <p className={styles.desc}>{r.description}</p>
              <p className={styles.meta}>
                {r.language && (
                  <span className={styles.lang}>
                    <span className={styles.langDot} aria-hidden="true" /> {r.language}
                  </span>
                )}
                <span>
                  <FiStar aria-hidden="true" /> {r.stars}
                  <span className="visually-hidden"> stars</span>
                </span>
              </p>
            </li>
          ))}
        </ul>
      )}

      <p className={styles.more}>
        <a href={profileUrl} target="_blank" rel="noopener noreferrer">
          All Repositories on GitHub <FiArrowUpRight aria-hidden="true" />
        </a>
      </p>
    </Section>
  )
}
