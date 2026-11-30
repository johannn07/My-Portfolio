// Who I am. To add another swappable photo: drop a square 600×600 WebP in
// public/profile/ and add an entry to `photos` — the label shows under the
// picture and the button cycles through them in order.
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import type { Profile } from './types'

export const profile: Profile = {
  name: 'John Anthony S. Besañez',
  handle: 'johannn',
  roles: ['Full-stack Developer', 'Game Developer'],
  bio:
    '4th-year BSIT student and DOST scholar at Cebu Institute of Technology – University. ' +
    'I build full-stack web and mobile apps and games — most recently an AI startup-readiness ' +
    'platform and a Global Game Jam 2026 Cebu champion. Looking for a software, game development ' +
    'or QA internship starting January 2027.',
  location: 'Cebu, Philippines',
  // Words for the scrolling band under the hero.
  ticker: ['Full-stack Developer', 'Game Developer', 'GGJ 2026 Champion', 'DOST Scholar', 'Cebu, Philippines', 'Open to Internships'],
  photos: [
    { src: 'profile/me.webp', label: 'Me', alt: 'John Anthony in glasses, outdoors by a stone wall' },
    { src: 'profile/still-me.webp', label: 'Still Me', alt: 'John Anthony grinning in a close-up selfie' },
  ],
  links: [
    { label: 'Email', href: 'mailto:johnanthonysb@gmail.com', icon: FiMail, display: 'johnanthonysb@gmail.com' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/john-anthony-besa%C3%B1ez',
      icon: FiLinkedin,
      display: 'in/john-anthony-besañez',
    },
    { label: 'GitHub', href: 'https://github.com/johannn07', icon: FiGithub, display: 'github.com/johannn07' },
  ],
}
