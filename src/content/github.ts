// Repos shown in the "More on GitHub" section, in this order. `name` is the
// GitHub repo name; `title`/`description` override what the API returns.
// Live language and star counts are fetched from the GitHub API.
import type { FeaturedRepo } from '../lib/github'

export const featuredRepos: FeaturedRepo[] = [
  {
    name: 'studdy-system',
    title: 'Studdy',
    description: 'Peer-to-peer tutoring platform for booking sessions between student tutors and tutees.',
  },
  {
    name: 'know-to-grow',
    title: 'Know to Grow',
    description: 'A Godot 4 learning game built on drag-and-drop option cards and challenge levels.',
  },
  {
    name: 'ReelTime',
    description: 'Movie reservation system with seat selection, showtimes and multi-cinema admin, built with Django.',
  },
  {
    name: 'event-qr-checkin',
    title: 'Event QR Check-in',
    description: 'Event registration with QR tickets and door check-in.',
  },
]
