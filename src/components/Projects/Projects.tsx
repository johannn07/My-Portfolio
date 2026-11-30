import { projects } from '../../content/projects'
import { sortProjects } from '../../lib/content'
import { AutoScroller } from '../AutoScroller/AutoScroller'
import { ProjectCard } from '../ProjectCard/ProjectCard'
import { Section } from '../Section/Section'
import styles from './Projects.module.css'

/** Project cards drifting sideways on a loop; hover to pause and wheel through them. */
export function Projects() {
  const list = sortProjects(projects)
  return (
    <Section id="projects" intro="Things I’ve built — hover to browse, and open one for the full story.">
      <div className={styles.wrap} data-reveal>
        <AutoScroller
          label="Projects"
          speed={0.35}
          items={list.map((p) => ({ key: p.slug, node: <ProjectCard project={p} /> }))}
        />
      </div>
    </Section>
  )
}
