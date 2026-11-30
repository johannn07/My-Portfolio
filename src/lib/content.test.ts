import { describe, expect, it } from 'vitest'
import { findMissingTech, projectMedia, sortCerts, sortProjects } from './content'
import type { Cert, Project } from '../content/types'

const p = (over: Partial<Project>): Project => ({
  slug: 'x',
  title: 'X',
  role: 'r',
  context: 'c',
  summary: 's',
  highlights: [],
  tech: [],
  images: [],
  year: 2026,
  ...over,
})

describe('sortProjects', () => {
  it('puts featured first, then newest year, then title A→Z', () => {
    const sorted = sortProjects([
      p({ slug: 'new', title: 'New', year: 2026 }),
      p({ slug: 'feat', title: 'Feat', year: 2024, featured: true }),
      p({ slug: 'b', title: 'Beta', year: 2025 }),
      p({ slug: 'a', title: 'Alpha', year: 2025 }),
    ])
    expect(sorted.map((x) => x.slug)).toEqual(['feat', 'new', 'a', 'b'])
  })
})

describe('sortCerts', () => {
  it('orders newest first', () => {
    const certs: Cert[] = [
      { name: 'Old', issuer: 'i', date: '2026-10' },
      { name: 'New', issuer: 'i', date: '2026-11' },
      { name: 'Older', issuer: 'i', date: '2024-05' },
    ]
    expect(sortCerts(certs).map((c) => c.name)).toEqual(['New', 'Old', 'Older'])
  })
})

describe('projectMedia', () => {
  it('puts the video first, then the images', () => {
    expect(projectMedia(p({ title: 'X', images: ['a.webp', 'b.webp'], video: 'v.mp4' }))).toEqual([
      { kind: 'video', src: 'v.mp4', poster: 'a.webp', label: 'X trailer' },
      { kind: 'image', src: 'a.webp', label: 'X screenshot 1' },
      { kind: 'image', src: 'b.webp', label: 'X screenshot 2' },
    ])
  })
})

describe('findMissingTech', () => {
  it('reports project tech not listed in the stack (case-insensitive)', () => {
    expect(
      findMissingTech([p({ slug: 'x', tech: ['React', 'Rust'] })], [{ group: 'F', items: [{ name: 'react' }] }]),
    ).toEqual([{ slug: 'x', tech: 'Rust' }])
  })
})
