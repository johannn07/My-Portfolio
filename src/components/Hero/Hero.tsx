import { FiArrowDown, FiDownload, FiMapPin } from 'react-icons/fi'
import { profile } from '../../content/profile'
import { about } from '../../content/about'
import { asset } from '../../lib/asset'
import { PhotoSwap } from '../PhotoSwap/PhotoSwap'
import { Doodle } from '../Doodle/Doodle'
import styles from './Hero.module.css'

export function Hero() {
  const resume = about.downloads[0]
  return (
    <>
    <div id="home" data-anchor aria-hidden="true" />
    <section aria-labelledby="home-heading" className={styles.hero} data-stack>
      <div className={styles.inner}>
        <div className={styles.photo} data-intro="1">
          <PhotoSwap photos={profile.photos} />
        </div>
        <div className={styles.text}>
          <p className={styles.handle} data-intro="2">
            <span translate="no">@{profile.handle}</span>
            <span className={styles.status}>
              <span className={styles.dot} aria-hidden="true" /> Open to internships · Jan 2027
            </span>
          </p>
          <h1 id="home-heading" className={styles.name} data-intro="3" translate="no">
            {profile.name}
          </h1>
          <p className={styles.roles} data-intro="4">
            {profile.roles.join(' · ')}
          </p>
          <p className={styles.bio} data-intro="5">
            {profile.bio}
          </p>
          <p className={styles.location} data-intro="5">
            <FiMapPin aria-hidden="true" /> {profile.location}
          </p>
          <div className={styles.actions} data-intro="6">
            <a href="#projects" className={styles.primary}>
              View Projects <FiArrowDown aria-hidden="true" />
            </a>
            <span className={styles.resumeWrap}>
              <a href={asset(resume.file)} download className={styles.secondary}>
                <FiDownload aria-hidden="true" /> Download Résumé
              </a>
              <Doodle kind="arrow" className={styles.resumeArrow} delay={900} />
            </span>
          </div>
          <ul className={styles.links} aria-label="Elsewhere" data-intro="6">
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
    </section>
    </>
  )
}
