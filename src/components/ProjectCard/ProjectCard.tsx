import { FiArrowUpRight, FiGithub, FiInfo, FiPlay } from 'react-icons/fi'
import { asset } from '../../lib/asset'
import type { Project } from '../../content/types'
import styles from './ProjectCard.module.css'

const external = { target: '_blank', rel: 'noopener noreferrer' } as const

export function ProjectCard({ project: p }: { project: Project }) {
  const liveLabel = p.liveLabel ?? 'Live Demo'
  const techId = `${p.slug}-tech`
  return (
    <article className={styles.card} data-reveal>
      <div className={styles.media}>
        <img
          src={asset(p.images[0])}
          alt={`Screenshot of ${p.title}`}
          width={1600}
          height={1000}
          loading="lazy"
          decoding="async"
          className={styles.cover}
        />
        {p.badges && p.badges.length > 0 && (
          <ul className={styles.badges} aria-label="Awards">
            {p.badges.map((b) => (
              <li key={b} className={styles.badge}>
                <span aria-hidden="true">🏆 </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={styles.body}>
        <p className={styles.meta}>
          {p.role} <span aria-hidden="true">·</span> {p.context}
        </p>
        <h3 className={styles.title}>{p.title}</h3>
        <p className={styles.summary}>{p.summary}</p>

        <ul className={styles.highlights}>
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <span id={techId} className="visually-hidden">
          Tech used
        </span>
        <ul className={styles.tech} aria-labelledby={techId}>
          {p.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        {p.notice && (
          <p className={styles.notice}>
            <FiInfo aria-hidden="true" /> {p.notice}
          </p>
        )}

        <div className={styles.links}>
          {p.liveUrl && (
            <a href={p.liveUrl} className={styles.primary} {...external}>
              {liveLabel === 'Play' ? <FiPlay aria-hidden="true" /> : <FiArrowUpRight aria-hidden="true" />}
              {liveLabel}
            </a>
          )}
          {p.repoUrl && (
            <a href={p.repoUrl} className={styles.secondary} {...external}>
              <FiGithub aria-hidden="true" /> Source Code
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
