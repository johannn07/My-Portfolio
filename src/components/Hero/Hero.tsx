import { useEffect, useState } from 'react'
import { FiArrowDown, FiArrowUpRight, FiClock, FiDownload, FiGithub } from 'react-icons/fi'
import { LuTrophy } from 'react-icons/lu'
import { profile } from '../../content/profile'
import { about } from '../../content/about'
import { projects } from '../../content/projects'
import { asset } from '../../lib/asset'
import { fetchRepoCount } from '../../lib/github'
import { linkClick, projectPath } from '../../lib/router'
import { formatClock } from '../../lib/time'
import { PhotoSwap } from '../PhotoSwap/PhotoSwap'
import { Doodle } from '../Doodle/Doodle'
import styles from './Hero.module.css'

const GITHUB_USER = 'johannn07'
const TIME_ZONE = 'Asia/Manila'

/** Live public-repo count; null while loading or if GitHub doesn't answer within 8 s. */
function useRepoCount(user: string) {
  const [count, setCount] = useState<number | null>(null)
  useEffect(() => {
    const ctrl = new AbortController()
    const timeout = setTimeout(() => ctrl.abort(), 8000)
    fetchRepoCount(user, fetch, ctrl.signal).then((n) => {
      if (!ctrl.signal.aborted) setCount(n)
    })
    return () => {
      clearTimeout(timeout)
      ctrl.abort()
    }
  }, [user])
  return count
}

/** The current time in `timeZone`, refreshed every 15 s. */
function useClock(timeZone: string) {
  const [now, setNow] = useState(() => formatClock(new Date(), timeZone))
  useEffect(() => {
    const id = setInterval(() => setNow(formatClock(new Date(), timeZone)), 15_000)
    return () => clearInterval(id)
  }, [timeZone])
  return now
}

/**
 * Bento hero: one big intro tile, the swappable photo, and small tiles for the things a
 * recruiter looks for first (availability, the GGJ win, GitHub, local time, résumé).
 */
export function Hero() {
  const resume = about.downloads[0]
  const chroma = projects.find((p) => p.slug === 'chroma')
  const repos = useRepoCount(GITHUB_USER)
  const time = useClock(TIME_ZONE)
  const chromaPath = projectPath('chroma')

  return (
    <>
      <div id="home" data-anchor aria-hidden="true" />
      <section aria-labelledby="home-heading" className={styles.hero}>
        <div className={styles.bento}>
          <div className={`${styles.tile} ${styles.intro}`} data-intro="1">
            <p className={styles.handle}>
              <span translate="no">@{profile.handle}</span>
              <span className={styles.status}>
                <span className={styles.dot} aria-hidden="true" /> Available Jan 2027
              </span>
            </p>
            <h1 id="home-heading" className={styles.name} translate="no">
              {profile.name}
            </h1>
            <p className={styles.roles}>{profile.roles.join(' · ')}</p>
            <p className={styles.bio}>{profile.bio}</p>
            <div className={styles.actions}>
              <a href="#projects" className={styles.primary}>
                View Projects <FiArrowDown aria-hidden="true" />
              </a>
              <ul className={styles.links} aria-label="Elsewhere">
                {profile.links.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className={styles.iconLink}
                      aria-label={label}
                      {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {Icon && <Icon aria-hidden="true" />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={`${styles.tile} ${styles.photo}`} data-intro="2" data-cursor="Swap">
            <PhotoSwap
              photos={profile.photos}
              fill
              sizes="(min-width: 64rem) 21rem, (min-width: 40rem) 45vw, calc(100vw - 4rem)"
            />
          </div>

          <div className={`${styles.tile} ${styles.open}`} data-intro="3">
            <p className={styles.kicker}>
              <span className={styles.dot} aria-hidden="true" /> Open to internships
            </p>
            <p className={styles.big}>January 2027</p>
            <p className={styles.small}>Software, game development or QA</p>
            <a href="#contact" className={styles.textLink}>
              Let’s talk <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <a
            href={chromaPath}
            onClick={linkClick(chromaPath)}
            className={`${styles.tile} ${styles.small4} ${styles.ggj} ${styles.link}`}
            data-intro="4"
            data-cursor="View"
          >
            <span className={styles.tileIcon} aria-hidden="true">
              <LuTrophy />
            </span>
            <span className={styles.big}>GGJ 2026</span>
            <span className={styles.small}>
              <span className={styles.champ}>
                Champion
                <Doodle kind="circle" className={styles.champCircle} delay={700} />
              </span>{' '}
              &amp; {chroma?.badges?.[1] ?? 'People’s Choice'} · Cebu
            </span>
            <FiArrowUpRight className={styles.corner} aria-hidden="true" />
          </a>

          <a
            href={`https://github.com/${GITHUB_USER}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.tile} ${styles.small4} ${styles.link}`}
            data-intro="5"
            data-cursor="Open"
          >
            <span className={styles.tileIcon} aria-hidden="true">
              <FiGithub />
            </span>
            <span className={styles.big}>{repos ?? `@${GITHUB_USER}`}</span>
            <span className={styles.small}>{repos === null ? 'Find me on GitHub' : 'public repos on GitHub'}</span>
            <FiArrowUpRight className={styles.corner} aria-hidden="true" />
          </a>

          <div className={`${styles.tile} ${styles.small4}`} data-intro="6">
            <span className={styles.tileIcon} aria-hidden="true">
              <FiClock />
            </span>
            <span className={styles.big}>{time}</span>
            <span className={styles.small}>in Cebu, Philippines · GMT+8</span>
          </div>

          <a
            href={asset(resume.file)}
            download
            className={`${styles.tile} ${styles.small4} ${styles.link}`}
            data-intro="7"
          >
            <span className={styles.tileIcon} aria-hidden="true">
              <FiDownload />
            </span>
            <span className={styles.big}>{resume.label}</span>
            <span className={styles.small}>PDF · {resume.note}</span>
            <FiArrowUpRight className={styles.corner} aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  )
}
