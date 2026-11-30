import { describe, expect, it } from 'vitest'
import { nextPhotoIndex } from './photos'

describe('nextPhotoIndex', () => {
  it('advances and wraps around', () => {
    expect(nextPhotoIndex(0, 2)).toBe(1)
    expect(nextPhotoIndex(1, 2)).toBe(0)
  })

  it('stays at 0 with a single photo', () => {
    expect(nextPhotoIndex(0, 1)).toBe(0)
  })
})
