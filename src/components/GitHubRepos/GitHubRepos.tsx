import { useEffect, useState, type CSSProperties } from 'react'
import { FiArrowUpRight, FiGithub, FiStar } from 'react-icons/fi'
import { featuredRepos } from '../../content/github'
import { fetchRepos, mergeFeatured, type GitHubRepo } from '../../lib/github'
import { tiltFor } from '../../lib/motion'
import { AutoScroller } from '../AutoScroller/AutoScroller'
import { Section } from '../Section/Section'
import styles from './GitHubRepos.module.css'

type State = { kind: 'loading' } | { kind: 'error' } | { kind: 'ready'; repos: GitHubRepo[] }

type Props = { user: string; fetchImpl?: typeof fetch; timeoutMs?: number }

/** Hand-picked repos (src/content/github.ts), enriched with live data from the GitHub API. */
export function GitHubRepos({ user, fetchImpl, timeoutMs = 8000 }: Props) {
  const [state, setState] = useState<State>({ kind: 'loading' })
  const profileUrl = `https://github.com/${user}`

  useEffect(() => {
    const ctrl = new AbortController()
    let unmounted = false
    // A stalled connection shouldn't leave the section waiting forever.
    const timer = setTimeout(() => ctrl.abort(), timeoutMs)
    fetchRepos(user, fetchImpl ?? fetch, ctrl.signal).then((res) => {
      clearTimeout(timer)
      if (unmounted) return
      setState(res.ok ? { kind: 'ready', repos: res.repos } : { kind: 'error' })
    })
    return () => {
      unmounted = true
      clearTimeout(timer)
      ctrl.abort()
    }
  }, [user, fetchImpl, timeoutMs])

  const cards = mergeFeatured(user, featuredRepos, state.kind === 'ready' ? state.repos : null)
  const status =
    state.kind === 'loading' ? 'Loading live stats…' : state.kind === 'error' ? 'Couldn’t load live stats right now.' : ''

  return (
    <Section id="github" title="More on GitHub" intro="A few more things I’ve worked on, with live stats from the GitHub API.">
      <p role="status" aria-live="polite" className={state.kind === 'error' ? styles.status : 'visually-hidden'}>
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

      <AutoScroller
        label="GitHub repositories"
        speed={0.3}
        className={styles.row}
        items={cards.map((r, i) => ({
          key: r.name,
          node: (
          <div
            className={styles.card}
            data-snap
            data-reveal="sticker"
            style={{ '--i': i * 2, '--tilt': `${tiltFor(i + 3) / 2}deg` } as CSSProperties}
          >
            <a href={r.url} target="_blank" rel="noopener noreferrer" className={styles.cardLink} data-cursor="Open">
              <h3 className={styles.name}>
                <FiGithub aria-hidden="true" />
                {r.title}
              </h3>
              <FiArrowUpRight aria-hidden="true" className={styles.arrow} />
            </a>
            <p className={styles.desc}>{r.description}</p>
            <p className={styles.meta} data-loading={state.kind === 'loading'}>
              {r.language && (
                <span className={styles.lang}>
                  <span className={styles.langDot} aria-hidden="true" /> {r.language}
                </span>
              )}
              {r.stars !== null && (
                <span>
                  <FiStar aria-hidden="true" /> {r.stars}
                  <span className="visually-hidden"> stars</span>
                </span>
              )}
              <span className={styles.repoName} translate="no">
                {r.name}
              </span>
            </p>
          </div>
          ),
        }))}
      />

      <p className={styles.more}>
        <a href={profileUrl} target="_blank" rel="noopener noreferrer">
          All Repositories on GitHub <FiArrowUpRight aria-hidden="true" />
        </a>
      </p>
    </Section>
  )
}
