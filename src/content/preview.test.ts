// Guards the link-preview tags: crawlers need absolute URLs and a 1200×630 image that exists.
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8')
const meta = (attr: string, key: string) => html.match(new RegExp(`${attr}="${key}"\\s+content="([^"]+)"`))?.[1]

describe('link preview tags', () => {
  it('has Open Graph and Twitter card tags with absolute https URLs', () => {
    for (const [attr, key] of [['property', 'og:title'], ['property', 'og:description'], ['property', 'og:url'], ['property', 'og:image'], ['name', 'twitter:card'], ['name', 'twitter:image']]) {
      expect(meta(attr, key), `${key} missing`).toBeTruthy()
    }
    expect(meta('property', 'og:image')).toMatch(/^https:\/\/johannn07\.github\.io\/My-Portfolio\/og-image\.png$/)
    expect(meta('name', 'twitter:card')).toBe('summary_large_image')
  })

  it('the preview image exists in public/', () => {
    expect(existsSync(resolve(process.cwd(), 'public/og-image.png'))).toBe(true)
  })
})
