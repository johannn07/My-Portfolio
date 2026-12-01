import { describe, expect, it } from 'vitest'
import { PHOTO_WIDTHS, nextPhotoIndex, photoSrcSet, photoVariant } from './photos'

describe('nextPhotoIndex', () => {
  it('advances and wraps around', () => {
    expect(nextPhotoIndex(0, 2)).toBe(1)
    expect(nextPhotoIndex(1, 2)).toBe(0)
  })

  it('stays at 0 with a single photo', () => {
    expect(nextPhotoIndex(0, 1)).toBe(0)
  })
})

describe('responsive photo variants', () => {
  it('names a width variant next to the original', () => {
    expect(photoVariant('profile/me.webp', 480)).toBe('profile/me-480.webp')
  })

  it('builds a srcset of every variant through the given URL builder', () => {
    expect(PHOTO_WIDTHS).toEqual([480, 800, 1200])
    expect(photoSrcSet('profile/me.webp', (s) => '/base/' + s)).toBe(
      '/base/profile/me-480.webp 480w, /base/profile/me-800.webp 800w, /base/profile/me-1200.webp 1200w',
    )
  })
})
