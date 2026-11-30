import type { IconType } from 'react-icons'

export type Photo = { src: string; label: string; alt: string }

export type ProfileLink = { label: string; href: string; icon?: IconType; display?: string }

export type Profile = {
  name: string
  handle: string
  roles: string[]
  bio: string
  location: string
  ticker: string[]
  photos: Photo[]
  links: ProfileLink[]
}

export type TechItem = { name: string; icon?: IconType }
export type TechGroup = { group: string; items: TechItem[] }

export type Project = {
  slug: string
  title: string
  role: string
  /** Where/why it was built, e.g. "Capstone project" or "Global Game Jam 2026 – Cebu". */
  context: string
  summary: string
  highlights: string[]
  badges?: string[]
  /** Must match names in techStack.ts (enforced by tests). */
  tech: string[]
  /** Paths under public/. images[0] is the card cover. */
  images: string[]
  /** Optional trailer under public/ (e.g. .mp4); shown first in the project's carousel. */
  video?: string
  liveUrl?: string
  liveLabel?: 'Live Demo' | 'Play'
  repoUrl?: string
  /** Shown as a muted note on the card, e.g. when a demo is offline. */
  notice?: string
  year: number
  featured?: boolean
}

export type Job = { title: string; org: string; period: string; points: string[] }
export type School = { name: string; program: string; period: string; notes?: string[] }
/** `date` is 'YYYY-MM'. */
export type Cert = { name: string; issuer: string; date: string }
export type Download = { label: string; note: string; file: string }

export type About = {
  experience: Job[]
  education: School[]
  certifications: Cert[]
  downloads: Download[]
}
