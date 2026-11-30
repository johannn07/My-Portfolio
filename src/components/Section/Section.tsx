import type { ReactNode } from 'react'
import { SECTIONS, type SectionId } from './sections'
import { Doodle } from '../Doodle/Doodle'
import styles from './Section.module.css'

type Props = { id: SectionId; title?: string; intro?: ReactNode; children: ReactNode }

/**
 * A numbered page section: mono label `02 · About`, an h2 heading, optional intro line.
 * Sections are sticky and stack over each other as you scroll. Because a pinned section
 * reports its pinned position, links and scroll-tracking target the invisible anchor
 * placed just before it (which always sits at the section's natural position).
 */
export function Section({ id, title, intro, children }: Props) {
  const index = SECTIONS.findIndex((s) => s.id === id)
  const label = SECTIONS[index].label
  const headingId = `${id}-heading`
  return (
    <>
      <div id={id} data-anchor aria-hidden="true" />
      <section aria-labelledby={headingId} className={styles.section} data-stack>
        <div className={styles.inner}>
          <p className={styles.label} aria-hidden="true">
            {String(index + 1).padStart(2, '0')} · {label}
          </p>
          <h2 id={headingId} className={styles.title}>
            <span className={styles.titleText}>
              {title ?? label}
              <Doodle kind="underline" delay={250} />
            </span>
          </h2>
          {intro && <p className={styles.intro}>{intro}</p>}
          {children}
        </div>
      </section>
    </>
  )
}
