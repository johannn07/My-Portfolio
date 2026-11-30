import type { CSSProperties } from 'react'
import { techStack } from '../../content/techStack'
import { tiltFor } from '../../lib/motion'
import { Section } from '../Section/Section'
import styles from './TechStack.module.css'

export function TechStack() {
  let n = 0 // running index across all groups, for varied tilts
  return (
    <Section id="stack" intro="The languages, frameworks and tools I’ve shipped real projects with.">
      <div className={styles.grid}>
        {techStack.map((g) => (
          <div key={g.group} className={styles.group} data-reveal>
            <h3 className={styles.groupTitle}>{g.group}</h3>
            <ul className={styles.chips}>
              {g.items.map(({ name, icon: Icon }, i) => (
                <li
                  key={name}
                  className={styles.chip}
                  data-reveal="sticker"
                  style={{ '--i': i, '--tilt': `${tiltFor(n++)}deg` } as CSSProperties}
                >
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
