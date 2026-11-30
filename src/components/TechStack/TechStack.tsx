import { techStack } from '../../content/techStack'
import { Section } from '../Section/Section'
import styles from './TechStack.module.css'

export function TechStack() {
  return (
    <Section id="stack" intro="The languages, frameworks and tools I've shipped real projects with.">
      <div className={styles.grid}>
        {techStack.map((g) => (
          <div key={g.group} className={styles.group} data-reveal>
            <h3 className={styles.groupTitle}>{g.group}</h3>
            <ul className={styles.chips}>
              {g.items.map(({ name, icon: Icon }) => (
                <li key={name} className={styles.chip}>
                  {Icon && <Icon aria-hidden="true" className={styles.icon} />}
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
