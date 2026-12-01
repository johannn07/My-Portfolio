// Guard tests on the real content. They fail with a message naming the bad
// entry, so a typo in a new project / tech / cert stops `npm test` and the deploy.
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { projects } from './projects'
import { techStack } from './techStack'
import { about } from './about'
import { profile } from './profile'
import { PHOTO_WIDTHS, photoVariant } from '../lib/photos'
import { findMissingTech } from '../lib/content'

const publicFileExists = (path: string) => existsSync(resolve(process.cwd(), 'public', path))

describe('projects', () => {
  it('has at least two projects', () => {
    expect(projects.length).toBeGreaterThanOrEqual(2)
  })

  it('uses unique, url-safe slugs', () => {
    const slugs = projects.map((p) => p.slug)
    for (const s of slugs) expect(s, `bad slug "${s}"`).toMatch(/^[a-z0-9-]+$/)
    expect(new Set(slugs).size, `duplicate slug in ${slugs.join(', ')}`).toBe(slugs.length)
  })

  it('every image exists in public/', () => {
    for (const p of projects) {
      expect(p.images.length, `${p.slug} has no images`).toBeGreaterThan(0)
      for (const img of p.images) expect(publicFileExists(img), `${p.slug}: missing public/${img}`).toBe(true)
    }
  })

  it('every trailer video exists in public/', () => {
    for (const p of projects) {
      if (p.video) expect(publicFileExists(p.video), `${p.slug}: missing public/${p.video}`).toBe(true)
    }
  })

  it('every project links somewhere, over https', () => {
    for (const p of projects) {
      expect(Boolean(p.liveUrl || p.repoUrl), `${p.slug} has no liveUrl or repoUrl`).toBe(true)
      for (const url of [p.liveUrl, p.repoUrl].filter(Boolean)) {
        expect(url, `${p.slug}: link must be https`).toMatch(/^https:\/\//)
      }
    }
  })

  it('every project tech is listed in the tech stack', () => {
    expect(findMissingTech(projects, techStack)).toEqual([])
  })
})

describe('tech stack', () => {
  it('lists each technology once', () => {
    const names = techStack.flatMap((g) => g.items.map((i) => i.name.toLowerCase()))
    const dupes = names.filter((n, i) => names.indexOf(n) !== i)
    expect(dupes, `duplicate tech: ${dupes.join(', ')}`).toEqual([])
  })
})

describe('about', () => {
  it('every download file exists', () => {
    for (const d of about.downloads) expect(publicFileExists(d.file), `missing public/${d.file}`).toBe(true)
  })

  it('cert dates are YYYY-MM', () => {
    for (const c of about.certifications) expect(c.date, `${c.name}: bad date`).toMatch(/^\d{4}-\d{2}$/)
  })
})

describe('profile', () => {
  it('every photo exists', () => {
    for (const ph of profile.photos) expect(publicFileExists(ph.src), `missing public/${ph.src}`).toBe(true)
  })

  it('every photo has its smaller variants (for srcset)', () => {
    for (const ph of profile.photos)
      for (const w of PHOTO_WIDTHS) expect(publicFileExists(photoVariant(ph.src, w)), `missing ${photoVariant(ph.src, w)}`).toBe(true)
  })
})
