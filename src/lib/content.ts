import type { Cert, Project, TechGroup } from '../content/types'

/** Featured first, then newest year, then title A→Z. */
export function sortProjects(projects: Project[]): Project[] {
  return [...projects].sort(
    (a, b) =>
      Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
      b.year - a.year ||
      a.title.localeCompare(b.title),
  )
}

/** Newest first ('YYYY-MM' sorts lexically). */
export function sortCerts(certs: Cert[]): Cert[] {
  return [...certs].sort((a, b) => b.date.localeCompare(a.date))
}

export type Media = { kind: 'video'; src: string; poster: string; label: string } | { kind: 'image'; src: string; label: string }

/** A project's carousel: its trailer first (if any), then its screenshots. */
export function projectMedia(p: Project): Media[] {
  const images: Media[] = p.images.map((src, i) => ({ kind: 'image', src, label: `${p.title} screenshot ${i + 1}` }))
  return p.video ? [{ kind: 'video', src: p.video, poster: p.images[0], label: `${p.title} trailer` }, ...images] : images
}

/** Project technologies that are not listed anywhere in the tech stack. */
export function findMissingTech(projects: Pick<Project, 'slug' | 'tech'>[], groups: TechGroup[]) {
  const known = new Set(groups.flatMap((g) => g.items.map((i) => i.name.toLowerCase())))
  return projects.flatMap((p) => p.tech.filter((t) => !known.has(t.toLowerCase())).map((tech) => ({ slug: p.slug, tech })))
}
