import type { IconType } from 'react-icons'

export type Photo = { src: string; label: string; alt: string }

export type ProfileLink = { label: string; href: string; icon?: IconType; display?: string }

export type Profile = {
  name: string
  handle: string
  roles: string[]
  bio: string
  location: string
  photos: Photo[]
  links: ProfileLink[]
}
