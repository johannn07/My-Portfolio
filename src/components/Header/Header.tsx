import { useEffect, useState, type ReactNode } from 'react'
import { SECTIONS } from '../Section/sections'
import { useActiveSection } from '../../hooks/useActiveSection'
import styles from './Header.module.css'

const IDS = SECTIONS.map((s) => s.id)

/** Sticky top bar: handle, section links, and a slot for the theme toggle. */
export function Header({ actions }: { actions?: ReactNode }) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(IDS)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <a href="#home" className={styles.brand} translate="no">
          <span aria-hidden="true" className={styles.prompt}>~/</span>johannn
        </a>
        <nav id="site-nav" aria-label="Primary" className={styles.nav} data-open={open}>
          <ul className={styles.links}>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={styles.link}
                  aria-current={active === s.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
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
