import { describe, expect, it } from 'vitest'
import { nextTheme, resolveTheme, safeStorage } from './theme'

describe('resolveTheme', () => {
  it('a saved choice wins over the OS setting', () => {
    expect(resolveTheme('dark', false)).toBe('dark')
    expect(resolveTheme('light', true)).toBe('light')
  })

  it('falls back to the OS setting when nothing valid is saved', () => {
    expect(resolveTheme(null, true)).toBe('dark')
    expect(resolveTheme('purple', false)).toBe('light')
  })
})

describe('nextTheme', () => {
  it('flips light and dark', () => {
    expect(nextTheme('light')).toBe('dark')
    expect(nextTheme('dark')).toBe('light')
  })
})

describe('safeStorage', () => {
  it('never throws when storage is blocked', () => {
    const blocked = {
      getItem: () => {
        throw new Error('SecurityError')
      },
      setItem: () => {
        throw new Error('QuotaExceededError')
      },
    }
    const s = safeStorage(blocked)
    expect(s.get('theme')).toBeNull()
    expect(() => s.set('theme', 'dark')).not.toThrow()
  })

  it('reads and writes through when storage works', () => {
    const s = safeStorage(localStorage)
    s.set('theme', 'dark')
    expect(s.get('theme')).toBe('dark')
  })
})
