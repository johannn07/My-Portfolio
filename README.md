# John Anthony S. Besañez — Portfolio

Personal portfolio of **John Anthony S. Besañez (johannn)**, a full-stack and game developer and 4th-year BSIT student at Cebu Institute of Technology – University. Built for the Mata Technologies *Web Development Intern — Skills Showcase Challenge*.

**Live site → https://johannn07.github.io/My-Portfolio/**

<p>
  <img src="docs/screenshots/desktop-light.png" alt="Desktop, light theme" width="70%" />
  <img src="docs/screenshots/mobile-dark.png" alt="Mobile, dark theme" width="24%" />
</p>

## Features

| Challenge requirement | Where it lives |
|---|---|
| **Home** — name, profile picture, short bio, intro animation | `src/components/Hero` (photo swaps between “Me” and “Still Me” on click) |
| **Projects** — ≥ 2 projects with title, description, tech, image and links | Self-scrolling row of cards (`src/components/Projects` + `AutoScroller`: drifts on its own, hover to pause and scroll with the wheel); each opens its own page (`ProjectPage`) with a media carousel (Chroma’s trailer included), full write-up, tech and links. Data in `src/content/projects.ts` |
| **Contact** — name / email / message form with a success alert | `src/components/ContactForm` + `Toast` (validated inline, no email is actually sent) |
| Responsive (mobile → desktop) | CSS Grid / Flexbox, checked at 360, 768 and 1280 px |
| Smooth navigation | Sticky header, smooth scrolling, sticky sections that stack as you scroll (`useStickyStack`), active-section highlight (`useActiveSection`) |
| **Bonus:** dark mode that remembers your choice | `ThemeToggle` + `useTheme`, saved in `localStorage`, no flash on load |
| **Bonus:** GitHub repos from the GitHub API | `src/components/GitHubRepos` — hand-picked repos (`src/content/github.ts`) in a self-scrolling row, with live language and star counts; still renders if the API is rate-limited or offline |
| **Bonus:** animations | Pixel-sprite scroll progress bar (`ScrollSprite`), scroll-speed ticker bands (`Ticker`), self-drawing doodles (`Doodle`), sticker-slap reveals, photo circle-reveal swap, scroll fade-ins and hover effects — all respect *reduced motion* |
| **Bonus:** deployed online | GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`) |
| Extra: About, Tech Stack, résumé & CV downloads | `src/components/About`, `src/components/TechStack`, files in `public/files/` |

## Technologies

React 19 · TypeScript · Vite · History-API routing (with a `404.html` fallback for GitHub Pages) · CSS Modules + CSS custom properties (no CSS framework) · react-icons · Vitest + React Testing Library · GitHub REST API · GitHub Actions · GitHub Pages

## Setup

Requires Node.js 20+.

```bash
git clone https://github.com/johannn07/My-Portfolio.git
cd My-Portfolio
npm ci
npm run dev      # http://localhost:5173/My-Portfolio/
npm test         # 57 unit + component tests
npm run build    # production build in dist/
npm run preview  # serve the production build locally
```

Every push to `main` runs the tests, builds, and deploys to GitHub Pages.

## Adding content

All content lives in typed data files under `src/content/` — components never hard-code it.

- **A project:** add screenshots to `public/projects/<slug>-1.webp` and an entry to `projects.ts`.
- **A GitHub repo in “More on GitHub”:** add `{ name, title?, description? }` to `github.ts`.
- **A project trailer:** put the video in `public/projects/` and set `video` on the project — it plays first in that project’s carousel.
- **A technology:** add `{ name, icon? }` to a group in `techStack.ts`.
- **A job, school or certification:** edit `about.ts` (certifications sort themselves newest-first).
- **A profile photo:** drop a square image in `public/profile/` and add it to `photos` in `profile.ts`.

`npm test` checks the content for you: a missing image or PDF, a duplicate slug, a non-`https` link, or a project technology that isn’t listed in the tech stack fails the build with a message naming the bad entry.

## History

The previous Next.js version of this site is kept on the [`legacy-nextjs`](https://github.com/johannn07/My-Portfolio/tree/legacy-nextjs) branch.
