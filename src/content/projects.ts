// My projects. To add one: put its screenshots in public/projects/<slug>-1.webp
// (16:10-ish, ~1600px wide) and add an object below. `tech` names must exist in
// techStack.ts, and every image path must exist — `npm test` checks both.
import type { Project } from './types'

export const projects: Project[] = [
  {
    slug: 'chroma',
    title: 'Chroma',
    role: 'Backend Developer',
    context: 'Global Game Jam 2026 – Cebu · 48 hours',
    summary:
      'A tactical action-adventure game where you wield color-based magic and hunt chromatic beasts to restore a world unraveling through corrupted hues.',
    highlights: [
      'Programmed player and enemy mechanics, controls and core game logic.',
      'Built enemy AI behavior and connected levels for seamless progression.',
      'Implemented game state management, including player stats.',
    ],
    badges: ['Champion', 'People’s Choice'],
    tech: ['Godot', 'GDScript'],
    images: [1, 2, 3, 4, 5, 6].map((n) => `projects/chroma-${n}.webp`),
    video: 'projects/chroma-trailer.mp4',
    liveUrl: 'https://xienshane.itch.io/chroma',
    liveLabel: 'Play',
    repoUrl: 'https://github.com/johannn07/Chroma',
    year: 2026,
    featured: true,
  },
  {
    slug: 'launchup',
    title: 'LaunchUp Enhanced',
    role: 'Full-stack Developer',
    context: 'Capstone project',
    summary: 'An AI-powered startup readiness evaluation platform with grounded, bias-corrected feedback.',
    highlights: [
      'Built a RAG pipeline over a verified rubric corpus with pgvector embeddings to minimize AI hallucinations.',
      'Reduced AI leniency bias with adversarial prompting, baseline score normalization and a leniency flag.',
      'Added Tesseract.js OCR for handwritten, photographed and PDF proposals.',
    ],
    tech: ['TypeScript', 'SvelteKit', 'NestJS', 'PostgreSQL', 'Neon', 'pgvector', 'Gemini', 'Tesseract.js'],
    images: [1, 2, 3, 4, 5, 6].map((n) => `projects/launchup-${n}.webp`),
    liveUrl: 'https://launchup-enhanced.vercel.app',
    repoUrl: 'https://github.com/johannn07/launchup',
    year: 2026,
    featured: true,
  },
  {
    slug: 'cookbook',
    title: 'CookBook',
    role: 'Full-stack Developer',
    context: 'Solo project',
    summary: 'A recipe organizer where one Spring Boot REST API powers both a React web app and a Kotlin Android app.',
    highlights: [
      'Implemented JWT and Google OAuth2 sign-in with email verification and password reset on web and Android.',
      'Built recipe collections, public/private recipes, and share links anyone can open without an account.',
      'Added an admin dashboard with usage stats and user/content management.',
    ],
    tech: ['Java', 'Spring Boot', 'React', 'Kotlin', 'PostgreSQL', 'Cloudinary'],
    images: [1, 2, 3, 4, 5].map((n) => `projects/cookbook-${n}.webp`),
    repoUrl: 'https://github.com/johannn07/IT342_G5_Besanez_CookBook',
    notice: 'Live demo paused — its Supabase backend is currently paused.',
    year: 2026,
  },
]
