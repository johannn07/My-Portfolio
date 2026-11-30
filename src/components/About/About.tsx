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

export function About() {
  return (
    <Section id="about" title="About Me" intro="Experience, education and the certifications I’ve earned along the way.">
      <div className={styles.layout}>
        <div className={styles.column}>
          <div className={styles.block} data-reveal>
            <h3 className={styles.blockTitle}>
              <FiBriefcase aria-hidden="true" /> Experience
            </h3>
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
          </div>

          <div className={styles.block} data-reveal>
            <h3 className={styles.blockTitle}>
              <LuGraduationCap aria-hidden="true" /> Education
            </h3>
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
          </div>
        </div>

        <div className={styles.column}>
          <div className={`${styles.block} ${styles.downloads}`} data-reveal>
            <h3 className={styles.blockTitle}>
              <FiFileText aria-hidden="true" /> Résumé &amp; CV
            </h3>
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
                    aria-label={`View ${d.label} in a new tab`}
                  >
                    View <FiExternalLink aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.block} data-reveal>
            <h3 className={styles.blockTitle} id="certs-heading">
              <FiAward aria-hidden="true" /> Certifications
            </h3>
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
          </div>
        </div>
      </div>
    </Section>
  )
}
