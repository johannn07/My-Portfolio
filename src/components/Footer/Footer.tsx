import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>© {new Date().getFullYear()} John Anthony S. Besañez</p>
        <p className={styles.meta}>Built with React, TypeScript &amp; Vite · Hosted on GitHub Pages</p>
      </div>
    </footer>
  )
}
