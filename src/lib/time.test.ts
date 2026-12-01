import { describe, expect, it } from 'vitest'
import { formatClock } from './time'

describe('formatClock', () => {
  it('shows the time in the given zone, not the visitor’s', () => {
    // 13:41 UTC is 9:41 PM in Cebu (UTC+8).
    expect(formatClock(new Date('2026-12-02T13:41:00Z'), 'Asia/Manila')).toBe('9:41 PM')
    expect(formatClock(new Date('2026-12-02T00:05:00Z'), 'Asia/Manila')).toBe('8:05 AM')
  })
})
