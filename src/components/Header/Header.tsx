import { useEffect, useRef, useState, type ReactNode } from 'react'
import { SECTIONS } from '../Section/sections'
import { useActiveSection } from '../../hooks/useActiveSection'
import { homeHref, linkClick } from '../../lib/router'
import styles from './Header.module.css'

const IDS = SECTIONS.map((s) => s.id)

/** Sticky top bar: handle, section links, and a slot for the theme toggle. */
export function Header({ actions, onHome = true }: { actions?: ReactNode; onHome?: boolean }) {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const active = useActiveSection(IDS)
  // On the home page section links are plain in-page anchors; from a project page
  // they navigate back home (in-app) and then scroll to the section.
  const go = (href: string) => (e: Parameters<ReturnType<typeof linkClick>>[0]) => {
    setOpen(false)
    if (!onHome) linkClick(href)(e)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      // Focus was on a link that is about to hide: hand it back to the menu button.
      if (document.getElementById('site-nav')?.contains(document.activeElement)) menuButton.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <a href={homeHref('home')} onClick={go(homeHref('home'))} className={styles.brand} translate="no">
          <span aria-hidden="true" className={styles.prompt}>~/</span>johannn
        </a>
        <nav id="site-nav" aria-label="Primary" className={styles.nav} data-open={open}>
          <ul className={styles.links}>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={homeHref(s.id)}
                  className={styles.link}
                  aria-current={onHome && active === s.id ? 'true' : undefined}
                  onClick={go(homeHref(s.id))}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.actions}>
          {actions}
          <button
            ref={menuButton}
            type="button"
            className={styles.menuButton}
            aria-controls="site-nav"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={styles.menuIcon} data-open={open} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}
