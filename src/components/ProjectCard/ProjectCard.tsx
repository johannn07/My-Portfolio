import { FiArrowUpRight } from 'react-icons/fi'
import { asset } from '../../lib/asset'
import { linkClick, projectPath } from '../../lib/router'
import type { Project } from '../../content/types'
import styles from './ProjectCard.module.css'

/** Compact card: cover, title and role. The whole card opens the project's page. */
export function ProjectCard({ project: p, wide = false }: { project: Project; wide?: boolean }) {
  const to = projectPath(p.slug)
  return (
    <article className={`${styles.card} ${wide ? styles.wide : ''}`}>
      <a href={to} onClick={linkClick(to)} className={styles.link}>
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
        </div>
        <div className={styles.body}>
          <div className={styles.text}>
            <h3 className={styles.title}>{p.title}</h3>
            <span className={styles.role}>{p.role}</span>
          </div>
          <span className={styles.arrow} aria-hidden="true">
            <FiArrowUpRight />
          </span>
        </div>
      </a>
    </article>
  )
}
