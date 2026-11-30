import { describe, expect, it } from 'vitest'
import { asset } from './asset'

describe('asset', () => {
  it('prefixes the Pages base path', () => {
    expect(asset('files/x.pdf')).toBe('/My-Portfolio/files/x.pdf')
  })

  it('does not double a leading slash', () => {
    expect(asset('/projects/a.webp')).toBe('/My-Portfolio/projects/a.webp')
  })
})
