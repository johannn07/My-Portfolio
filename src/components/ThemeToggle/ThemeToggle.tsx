import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../../hooks/useTheme'
import styles from './ThemeToggle.module.css'

export function ThemeToggle() {
  const [theme, toggle] = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button type="button" className={styles.toggle} onClick={toggle} aria-label={`Switch to ${next} theme`}>
      <span className={styles.icon} data-theme-icon={theme} aria-hidden="true">
        {theme === 'dark' ? <FiSun /> : <FiMoon />}
      </span>
    </button>
  )
}
