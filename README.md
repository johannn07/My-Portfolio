# John Anthony S. Besañez — Portfolio

Personal portfolio of **John Anthony S. Besañez (johannn)**, a full-stack and game developer and 4th-year BSIT student at Cebu Institute of Technology – University. Built for the Mata Technologies *Web Development Intern — Skills Showcase Challenge*.

**Live site → https://johannn07.github.io/My-Portfolio/**

<p>
  <img src="docs/screenshots/hero-desktop-light.webp" alt="Bento hero on desktop, light theme" width="74%" />
  <img src="docs/screenshots/mobile-hero-dark.webp" alt="Hero on a phone, dark theme" width="22%" />
</p>
<p>
  <img src="docs/screenshots/projects-dark.webp" alt="Projects spotlight carousel playing Chroma's trailer, dark theme" width="49%" />
  <img src="docs/screenshots/about-dark.webp" alt="About Me bento tiles, dark theme" width="49%" />
</p>
<p>
  <img src="docs/screenshots/project-page-light.webp" alt="LaunchUp Enhanced project page with its screenshot carousel" width="49%" />
</p>

## Features

| Challenge requirement | Where it lives |
|---|---|
| **Home** — name, profile picture, short bio, intro animation | `src/components/Hero`: a bento grid with the intro, a swappable photo (“Me” / “Still Me”, circle-reveal on click) and tiles for availability, the GGJ 2026 win (opens Chroma), a live GitHub repo count, the local time in Cebu and a résumé download. Tiles rise in on load. |
| **Projects** — ≥ 2 projects with title, description, tech, image and links | `src/components/Projects`: a spotlight carousel, one project at a time with its neighbours peeking in. The centred card plays its media — Chroma’s trailer, or each project’s screenshots one by one — and stays until it has run once. Pause button, progress dots, hover to hold. Each project opens its own page (`ProjectPage`) with a media carousel, write-up, tech and links. Data in `src/content/projects.ts`. |
| **Contact** — name / email / message form with a success alert | `src/components/ContactForm` + `Toast`: validated inline; the success toast pauses while hovered or focused. No email is actually sent. |
| Responsive (mobile → desktop) | CSS Grid / Flexbox (12 → 6 → 2 column bento), checked at 375, 768, 1280 and 1440 px. |
| Smooth navigation | Sticky header, smooth scrolling, active-section highlight (`useActiveSection`), deep links such as `/#projects` and `/projects/chroma`. |
| **Bonus:** dark mode that remembers your choice | `ThemeToggle` + `useTheme`, saved in `localStorage`, applied before first paint (no flash). |
| **Bonus:** GitHub repos from the GitHub API | `src/components/GitHubRepos`: hand-picked repos (`src/content/github.ts`) in a self-scrolling row with live language and star counts, plus the live repo count in the hero. Both still render if the API is rate-limited or offline. |
| **Bonus:** animations | Snap cursor (a ring that wraps the button or card you’re on), pixel cursor trail, “View / Next / Download” cursor labels and a pixel-star click burst (`CursorFX`, `SnapCursor`); pixel-sprite scroll progress bar; scroll-speed ticker bands; self-drawing doodles; sticker-slap reveals. All respect *reduced motion*; cursor effects are mouse-only. |
| **Bonus:** deployed online | GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`). |
| Extra | About Me bento (experience, education, certifications), Tech Stack, résumé & CV downloads (`public/files/`), link previews for LinkedIn / Messenger / Slack (Open Graph + Twitter cards). |

### Performance & accessibility

- **Fonts** are self-hosted (Bricolage Grotesque, Manrope, JetBrains Mono — SIL Open Font License, see `public/fonts/`) and preloaded, so the first layout already uses them.
- **Images** are WebP; profile photos ship 480 / 800 / 1200 px copies through `srcset`.
- **Nothing heavy loads early:** the 18 MB trailer only downloads once the Projects section is on screen, and the GitHub row adds its looping copies only when it nears the screen.
- **Accessibility:** semantic landmarks and headings, a skip link, keyboard-reachable everything, visible focus, labelled carousels, decorative copies hidden from screen readers (but still clickable), WCAG AA contrast in both themes.
- **[PageSpeed Insights](https://pagespeed.web.dev/analysis/https-johannn07-github-io-My-Portfolio/vdamccivxidky21yshktta?form_factor=mobile)** on the live site (Lighthouse 13, 2 Dec 2026):

  | | Performance | Accessibility | Best Practices | SEO |
  |---|---|---|---|---|
  | Mobile (Moto G Power, slow 4G) | 97 | 100 | 100 | 100 |
  | Desktop | 100 | 100 | 100 | 100 |

  Mobile: content appears at 1.4 s, 10 ms of blocking time, zero layout shift.

## Technologies

React 19 · TypeScript · Vite · History-API routing (with a `404.html` fallback for GitHub Pages) · CSS Modules + CSS custom properties (no CSS framework) · react-icons · Fontsource fonts · Vitest + React Testing Library · GitHub REST API · GitHub Actions · GitHub Pages

## Setup

Requires **Node.js 22.12 or newer** (the test runner needs it; the build alone runs on 20.19+).

```bash
git clone https://github.com/johannn07/My-Portfolio.git
cd My-Portfolio
npm ci
npm run dev      # http://localhost:5173/My-Portfolio/
npm test         # 143 unit + component tests
npm run build    # production build in dist/
npm run preview  # serve the production build locally
```

Every push to `main` runs the tests, builds, and deploys to GitHub Pages.

## Adding content

All content lives in typed data files under `src/content/` — components never hard-code it.

- **A project:** add screenshots as `public/projects/<slug>-1.webp`, `-2.webp`, … (16:10, about 1600 px wide) and an entry to `projects.ts`. In the spotlight its screenshots play 1.5 s each.
- **A project trailer:** put the video in `public/projects/` and set `video` on the project. It plays muted in the spotlight (which waits for it) and first in the project page’s carousel.
- **A GitHub repo in “More on GitHub”:** add `{ name, title?, description? }` to `github.ts`.
- **A technology:** add `{ name, icon? }` to a group in `techStack.ts`.
- **A job, school or certification:** edit `about.ts` (certifications sort themselves newest-first).
- **A profile photo:** add a square image to `public/profile/` plus its `-480`, `-800` and `-1200` copies, and list it in `photos` in `profile.ts`.

`npm test` checks the content for you: a missing image, photo size or PDF, a duplicate slug, a non-`https` link, a project technology that isn’t in the tech stack, or a missing font or link-preview image fails the build with a message naming the bad entry.

## History

The previous Next.js version of this site is kept on the [`legacy-nextjs`](https://github.com/johannn07/My-Portfolio/tree/legacy-nextjs) branch.
