import { projects } from '../../content/projects'
import { sortProjects } from '../../lib/content'
import { ProjectCard } from '../ProjectCard/ProjectCard'
import { Section } from '../Section/Section'
import styles from './Projects.module.css'

export function Projects() {
  const list = sortProjects(projects)
  return (
    <Section id="projects" intro="Things I've built — from a 48-hour game jam win to a full-stack AI platform.">
      <div className={styles.grid} data-many={list.length > 4}>
        {list.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </Section>
  )
}
