import { useEffect } from 'react'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiGithub, FiInfo, FiPlay } from 'react-icons/fi'
import { projects } from '../../content/projects'
import { profile } from '../../content/profile'
import { projectMedia, sortProjects } from '../../lib/content'
import { homeHref, linkClick, projectPath } from '../../lib/router'
import { MediaCarousel } from '../MediaCarousel/MediaCarousel'
import { Doodle } from '../Doodle/Doodle'
import styles from './ProjectPage.module.css'

const external = { target: '_blank', rel: 'noopener noreferrer' } as const

function BackLink() {
  const to = homeHref('projects')
  return (
    <a href={to} onClick={linkClick(to)} className={styles.back}>
      <FiArrowLeft aria-hidden="true" /> All Projects
    </a>
  )
}

/** Dedicated page for one project: media carousel plus the full write-up. */
export function ProjectPage({ slug }: { slug: string }) {
  const ordered = sortProjects(projects)
  const index = ordered.findIndex((p) => p.slug === slug)
  const p = ordered[index]

  useEffect(() => {
    document.title = p ? `${p.title} · ${profile.name}` : `Project not found · ${profile.name}`
    return () => {
      document.title = `${profile.name} · Full-stack & Game Developer`
    }
  }, [p])

  if (!p) {
    return (
      <article className={styles.page}>
        <BackLink />
        <h1 className={styles.title}>Project not found</h1>
        <p className={styles.summary}>That project doesn’t exist (or moved). Head back to see them all.</p>
      </article>
    )
  }

  const next = ordered[(index + 1) % ordered.length]
  const prev = ordered[(index - 1 + ordered.length) % ordered.length]
  const liveLabel = p.liveLabel ?? 'Live Demo'

  return (
    <article className={styles.page}>
      <BackLink />

      <header className={styles.header}>
        <p className={styles.meta}>
          {p.role} <span aria-hidden="true">·</span> {p.context}
        </p>
        <h1 className={styles.title}>{p.title}</h1>
        {p.badges && p.badges.length > 0 && (
          <ul className={styles.badges} aria-label="Awards">
            {p.badges.map((b, i) => (
              <li key={b} className={styles.badge}>
                <span aria-hidden="true">🏆 </span>
                <span>{b}</span>
                {i === 0 && <Doodle kind="circle" delay={500} />}
              </li>
            ))}
          </ul>
        )}
        <p className={styles.summary}>{p.summary}</p>
      </header>

      <MediaCarousel items={projectMedia(p)} label={`${p.title} media`} />

      <div className={styles.details}>
        <section aria-labelledby="what-i-did" className={styles.block}>
          <h2 id="what-i-did" className={styles.blockTitle}>
            What I did
          </h2>
          <ul className={styles.highlights}>
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>

        <aside className={styles.side}>
          <div className={styles.block}>
            <h2 id="tech-used" className={styles.blockTitle}>
              Tech used
            </h2>
            <ul className={styles.tech} aria-labelledby="tech-used">
              {p.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          {p.notice && (
            <p className={styles.notice}>
              <FiInfo aria-hidden="true" /> {p.notice}
            </p>
          )}

          <div className={styles.links}>
            {p.liveUrl && (
              <a href={p.liveUrl} className={styles.primary} data-cursor={p.liveLabel ?? 'Open'} {...external}>
                {liveLabel === 'Play' ? <FiPlay aria-hidden="true" /> : <FiArrowUpRight aria-hidden="true" />}
                {liveLabel}
              </a>
            )}
            {p.repoUrl && (
              <a href={p.repoUrl} className={styles.secondary} data-cursor="Code" {...external}>
                <FiGithub aria-hidden="true" /> Source Code
              </a>
            )}
          </div>
        </aside>
      </div>

      {next && next.slug !== p.slug && (
        <nav className={styles.pager} aria-label="More projects">
          <a href={projectPath(prev.slug)} onClick={linkClick(projectPath(prev.slug))} className={`${styles.pageLink} ${styles.prev}`}>
            <span className={styles.pageLabel}>Previous project</span>
            <span className={styles.pageTitle}>
              <FiArrowLeft aria-hidden="true" /> {prev.title}
            </span>
          </a>
          <a href={projectPath(next.slug)} onClick={linkClick(projectPath(next.slug))} className={`${styles.pageLink} ${styles.next}`}>
            <span className={styles.pageLabel}>Next project</span>
            <span className={styles.pageTitle}>
              {next.title} <FiArrowRight aria-hidden="true" />
            </span>
          </a>
        </nav>
      )}
    </article>
  )
}
