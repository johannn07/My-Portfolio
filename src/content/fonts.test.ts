// Guards the self-hosted fonts: preloaded from index.html (so the first layout already uses
// them — no swap re-layout), declared in fonts.css, and present in public/fonts/.
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const read = (p: string) => readFileSync(resolve(process.cwd(), p), 'utf8')
const html = read('index.html')
const css = read('src/styles/fonts.css')
const FONTS = ['bricolage-grotesque', 'manrope', 'jetbrains-mono']

describe('self-hosted fonts', () => {
  it('no longer loads anything from Google Fonts', () => {
    expect(html).not.toMatch(/fonts\.(googleapis|gstatic)\.com/)
  })

  it.each(FONTS)('%s is preloaded, declared and present', (name) => {
    const file = `/fonts/${name}.woff2`
    expect(html).toMatch(new RegExp(`<link[^>]+rel="preload"[^>]+href="${file}"[^>]+as="font"[^>]+type="font/woff2"[^>]+crossorigin`))
    expect(css).toContain(`url('${file}')`)
    expect(existsSync(resolve(process.cwd(), 'public', file.slice(1)))).toBe(true)
  })
})
