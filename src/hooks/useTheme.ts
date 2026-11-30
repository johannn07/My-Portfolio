import { useCallback, useEffect, useState } from 'react'
import { THEME_KEY, nextTheme, resolveTheme, safeStorage, type Theme } from '../lib/theme'

const THEME_COLOR: Record<Theme, string> = { light: '#f6faf9', dark: '#0a1517' }

function getStorage(): Storage | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

function initialTheme(): Theme {
  const fromDom = document.documentElement.dataset.theme
  if (fromDom === 'light' || fromDom === 'dark') return fromDom
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
  return resolveTheme(safeStorage(getStorage()).get(THEME_KEY), prefersDark)
}

/** Current theme plus a toggle that saves the choice. */
export function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(initialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme])
  }, [theme])

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = nextTheme(t)
      safeStorage(getStorage()).set(THEME_KEY, next)
      return next
    })
  }, [])

  return [theme, toggle]
}
