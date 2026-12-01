import type { ReactNode } from 'react'
import type { IconType } from 'react-icons'
import { FiAward, FiBriefcase, FiDownload, FiExternalLink, FiFileText } from 'react-icons/fi'
import { LuGraduationCap } from 'react-icons/lu'
import { about } from '../../content/about'
import { asset } from '../../lib/asset'
import { sortCerts } from '../../lib/content'
import { Section } from '../Section/Section'
import styles from './About.module.css'

const MONTH_FMT = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' })
const formatMonth = (ym: string) => {
  const [y, m] = ym.split('-').map(Number)
  return MONTH_FMT.format(new Date(y, m - 1, 1))
}

/** A titled card whose body scrolls on its own, so lists can grow without stretching the page. */
function Card({ id, title, icon: Icon, area, children }: { id: string; title: string; icon: IconType; area: string; children: ReactNode }) {
  const headingId = `about-${id}-heading`
  return (
    <div className={`${styles.block} ${styles[area]}`} data-reveal>
      <h3 className={styles.blockTitle} id={headingId}>
        <Icon aria-hidden="true" /> {title}
      </h3>
      {/* Focusable so keyboard users can scroll it too. */}
      <div className={styles.scroll} role="region" aria-labelledby={headingId} tabIndex={0}>
        {children}
      </div>
    </div>
  )
}

export function About() {
  return (
    <Section id="about" title="About Me" intro="Experience, education and the certifications I’ve earned along the way.">
      <div className={styles.layout}>
        <Card id="experience" title="Experience" icon={FiBriefcase} area="areaExp">
          {about.experience.map((job) => (
            <div key={job.title + job.org} className={styles.entry}>
              <div className={styles.entryHead}>
                <p className={styles.entryTitle}>{job.title}</p>
                <p className={styles.period}>{job.period}</p>
              </div>
              <p className={styles.org}>{job.org}</p>
              <ul className={styles.points}>
                {job.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </Card>

        <Card id="files" title="Résumé & CV" icon={FiFileText} area="areaFiles">
          <ul className={styles.fileList}>
            {about.downloads.map((d) => (
              <li key={d.file} className={styles.file}>
                <a href={asset(d.file)} download className={styles.download}>
                  <FiDownload aria-hidden="true" />
                  <span>
                    {d.label} · {d.note} · PDF
                  </span>
                </a>
                <a
                  href={asset(d.file)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.view}
                  data-cursor="Open"
                  aria-label={`View ${d.label} in a new tab`}
                >
                  View <FiExternalLink aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </Card>

        <Card id="education" title="Education" icon={LuGraduationCap} area="areaEdu">
          {about.education.map((s) => (
            <div key={s.name} className={styles.entry}>
              <div className={styles.entryHead}>
                <p className={styles.entryTitle}>{s.name}</p>
                <p className={styles.period}>{s.period}</p>
              </div>
              <p className={styles.org}>{s.program}</p>
              {s.notes && (
                <ul className={styles.tags}>
                  {s.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </Card>

        <Card id="certs" title="Certifications" icon={FiAward} area="areaCerts">
          <ul className={styles.certs} aria-label="Certifications">
            {sortCerts(about.certifications).map((c) => (
              <li key={c.name} className={styles.cert}>
                <span className={styles.certName}>{c.name}</span>
                <span className={styles.certMeta}>
                  {c.issuer} · <time dateTime={c.date}>{formatMonth(c.date)}</time>
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  )
}
