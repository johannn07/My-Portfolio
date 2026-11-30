export type Theme = 'light' | 'dark'

export const THEME_KEY = 'theme'

/** A saved 'light'/'dark' choice wins; anything else follows the OS setting. */
export function resolveTheme(stored: string | null, prefersDark: boolean): Theme {
  if (stored === 'light' || stored === 'dark') return stored
  return prefersDark ? 'dark' : 'light'
}

export function nextTheme(t: Theme): Theme {
  return t === 'dark' ? 'light' : 'dark'
}

/** Wraps Storage so private mode / blocked storage never throws. */
export function safeStorage(s: Pick<Storage, 'getItem' | 'setItem'> | null | undefined) {
  return {
    get(key: string): string | null {
      try {
        return s?.getItem(key) ?? null
      } catch {
        return null
      }
    },
    set(key: string, value: string): void {
      try {
        s?.setItem(key, value)
      } catch {
        /* storage unavailable: the choice lasts for this visit only */
      }
    },
  }
}
