import { useCallback, useEffect, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { projects } from '../../content/projects'
import { sortProjects } from '../../lib/content'
import { ProjectCard } from '../ProjectCard/ProjectCard'
import { Section } from '../Section/Section'
import styles from './Projects.module.css'

/** Horizontally swipeable row of project cards (scroll-snap), with arrow buttons on wider screens. */
export function Projects() {
  const list = sortProjects(projects)
  const row = useRef<HTMLUListElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const el = row.current
    if (!el) return
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const scrollBy = (dir: 1 | -1) => {
    const el = row.current
    const card = el?.querySelector('li')
    if (!el || !card) return
    el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 20), behavior: 'smooth' })
  }

  return (
    <Section id="projects" intro="Things I’ve built — swipe through, and open one for the full story.">
      <div className={styles.wrap} data-reveal data-at-start={edges.start} data-at-end={edges.end}>
        <ul ref={row} className={styles.row} aria-label="Projects" tabIndex={0} onScroll={update}>
          {list.map((p) => (
            <li key={p.slug} className={styles.item}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
        <div className={styles.arrows}>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => scrollBy(-1)}
            disabled={edges.start}
            aria-label="Scroll projects left"
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => scrollBy(1)}
            disabled={edges.end}
            aria-label="Scroll projects right"
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
    </Section>
  )
}
