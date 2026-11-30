# Personal Portfolio Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A deployed, minimalist React portfolio for **John Anthony S. Besañez ("johannn")**. Six sections: Home, About (experience, education, certifications, résumé and CV downloads), Tech Stack, Projects, GitHub and Contact. It must meet every "Must Have" and every "Bonus" item of the Mata Technologies Web Development Intern Skills Showcase Challenge. All content lives in typed data files, so adding a project, technology, certification or job later means editing one file.

**Architecture:** A single-page app built with Vite, React and TypeScript, with no router. Each section is a component that only renders data from `src/content/*.ts`. All content is kept out of the components. Plain functions live in `src/lib/` and are unit-tested with Vitest; components are tested with React Testing Library. The site replaces the June Next.js site in `johannn07/My-Portfolio`; that code is saved first on a `legacy-nextjs` branch. A GitHub Actions workflow deploys to GitHub Pages.

**Tech Stack:** React 18, TypeScript, Vite, CSS Modules plus global CSS custom properties (no CSS framework), `react-icons` (Simple Icons set), Vitest, @testing-library/react, jsdom, the GitHub REST API (public, no auth), GitHub Pages and GitHub Actions.

**Spec:** `C:\Users\John Anthony\Downloads\Skills Showcase Challenge _ IT & Operations (IT & Programming).pdf`. Content sources: `C:\Users\John Anthony\Documents\Application Documents\Besañez_CV.pdf` and `…\Resume.pdf`.

## Global Constraints

- Required sections from the spec:
  - **Home:** name, profile picture, short bio; optional banner or intro animation.
  - **Projects:** at least 2, each with title, description, tech used, and an image or link.
  - **Contact:** a form with name, email and message. The spec says it "does not need to send email — just show a success alert on submit".
- Additions you asked for:
  - a **Tech Stack** section
  - an **About** section with **downloads of both PDFs**
  - a swappable profile photo labelled **"Me" / "Still Me"**
  - the live **GitHub** section (the API bonus)
- "Must be responsive (works well on mobile and desktop)". Verify at **360, 768 and 1280 px**, with no horizontal scroll at any width.
- "Clean, organized layout (use Flexbox/Grid…)". "Smooth navigation between sections".
- Bonus items, all in scope:
  - dark mode toggle **that saves the preference**
  - GitHub repos loaded from the API
  - scroll fade-ins and hover effects
  - deployed online
- **Repo:** `github.com/johannn07/My-Portfolio`. Before anything is replaced, the current `main` is pushed to the branch `legacy-nextjs`.
- **Live URL:** `https://johannn07.github.io/My-Portfolio/`. `vite.config.ts` sets `base: '/My-Portfolio/'` (case-sensitive). Paths to anything in `public/` go through `asset()` (built on `import.meta.env.BASE_URL`), never a leading `/`.
- **PDFs are published as-is** (your decision): `public/files/John-Anthony-Besanez-Resume.pdf` and `public/files/John-Anthony-Besanez-CV.pdf`. ASCII file names avoid `ñ` URL-encoding issues.
- README.md must contain: short description, technologies used, setup instructions, **link to the live site**, and screenshots.
- Submission: source in the GitHub repo **and** as a ZIP on Google Drive. You submit the Drive link and live URL in the challenge form yourself.
- **Scalability rule:** components never hardcode content. Each kind of content is one entry in one file:
  - a project: `projects.ts` plus its images in `public/projects/`
  - a technology: `techStack.ts`
  - a job, school or certification: `about.ts`
  - a photo: `profile.ts`

  Tests enforce consistency (Task 3).
- Motion respects `prefers-reduced-motion: reduce`.
- Runtime dependencies are limited to `react`, `react-dom` and `react-icons`.

## Design direction

The direction is drawn from minimalist developer portfolios. Brittany Chiang's site (dark, minimal, name, title and a one-line intro above the fold) is the reference most roundups cite. The common pattern in minimal teal designs is a neutral base with teal used sparingly, following a 60-30-10 split.

- **Layout:** one centered column (`max-width: 68rem`; text blocks `max-width: 65ch`), lots of whitespace, and a small mono label above each heading (`02 · About`). The header is a sticky top bar with `johannn` on the left in mono and section links plus the theme toggle on the right. On phones it collapses into a menu button.
- **Color:** teal/green-blue accent on neutral slate. Contrast checked to WCAG AA in both themes:

| Token | Light | Dark | Contrast |
|---|---|---|---|
| `--bg` | `#F6FAF9` | `#0A1517` | |
| `--surface` | `#FFFFFF` | `#10201F` | |
| `--text` | `#0D1F22` | `#E4F1EF` | 16.2 / 16.0 on bg |
| `--muted` | `#4B6166` | `#93ACAA` | 6.2 / 7.7 on bg |
| `--accent` | `#0B7A75` | `#3CCFBE` | 4.9 / 9.6 on bg |
| `--accent-hover` | `#095F5B` | `#6FE0D2` | |
| `--border` | `#D8E5E3` | `#1E3433` | decorative only |
| `--on-accent` (button text) | `#FFFFFF` | `#0A1517` | 5.2 / 9.6 |

- **Type:** Manrope for body and headings, JetBrains Mono for labels, chips and the handle. Fluid sizes via `clamp()`.
- **Accent use:** links, the focus ring, the active nav item, chip borders on hover, primary buttons, and award badges. Never large background fills.

## Skill roles (one leads, the rest review)

- **Look and layout:** `design-taste-frontend` leads, held to the direction above.
- **Motion:** `emil:animate` and `emil:choreograph` (Task 8).
- **Review only:** `web-design-guidelines`, `/impeccable audit`, `emil:review-animations`, `emil:break-ui` (Task 8).

## Content (from your CV, Resume and the old site's data)

**Profile** (`src/content/profile.ts`)

- name: `John Anthony S. Besañez`
- handle: `johannn`
- roles: `['Full-stack Developer', 'Game Developer']`
- bio (draft): "4th-year BSIT student and DOST scholar at Cebu Institute of Technology – University. I build full-stack web and mobile apps and games — most recently an AI startup-readiness platform and a Global Game Jam 2026 Cebu champion. Looking for a software, game development or QA internship starting January 2027."
- location: `Cebu, Philippines`
- links:
  - `mailto:johnanthonysb@gmail.com`
  - `https://www.linkedin.com/in/john-anthony-besa%C3%B1ez`
  - `https://github.com/johannn07`
- photos:
  - `{ src: 'profile/me.webp', label: 'Me', alt: 'John Anthony smiling on a rooftop' }`, from `assets-staging/photo-me.jpg`
  - `{ src: 'profile/still-me.webp', label: 'Still Me', alt: 'John Anthony grinning in a selfie' }`, from `assets-staging/photo-still-me-original.jpg`. Crop to the square `x 400–1160, y 520–1280` (on the 1500×2000 original) so the people in the background are cut out.
  - Both are exported at 600×600 WebP.

**About** (`src/content/about.ts`)

- experience:
  - **IT Intern, Ollopa Corporation, Aug–Sep 2026**
    - Audited a client e-commerce site and documented 12 issues ranked P0–P3 (including an exposed API key, layout and header defects, and login-screen UX problems).
    - Used AI and prompt engineering for daily tasks and web inventory automation.
    - Managed social media engagement for the company's e-commerce brand.
- education:
  - CIT-U, BS Information Technology, 2023–2027. DOST Scholar; Academic Achiever 2024–2026.
  - Asian College of Technology, Senior High School (STEM), 2021–2023.
- certifications (newest first):
  - AWS Academy Graduate – Generative AI (AWS, Nov 2026)
  - AWS Academy Graduate – Cloud Foundations (AWS, Oct 2026)
  - Cybersecurity Fundamentals (IBM SkillsBuild, Oct 2026)
  - AWS for Beginners (Great Learning Academy, Sep 2026)
  - Artificial Intelligence Fundamentals (IBM SkillsBuild, Aug 2026)
  - PhilNITS Fundamental IT Engineers (FE) Exam (Apr 2026)
  - ASEAN AI Literacy Training (ASEAN Foundation, Nov 2025)
  - Java OOP Certificate (CodeChum, May 2025)
  - HTML Certificate (SoloLearn, Jan 2025)
  - C Programming Certificate (CodeChum, May 2024)
- downloads:
  - `{ label: 'Résumé', note: '1 page', file: 'files/John-Anthony-Besanez-Resume.pdf' }`
  - `{ label: 'Full CV', note: '3 pages', file: 'files/John-Anthony-Besanez-CV.pdf' }`

**Projects** (`src/content/projects.ts`)

| slug | title | role · context | badges | tech | highlights | links | images |
|---|---|---|---|---|---|---|---|
| `chroma` | Chroma | Backend Developer · Global Game Jam 2026 – Cebu (48 hours) | Champion, People's Choice | Godot, GDScript | Programmed player and enemy mechanics, controls, AI behavior and core game logic | play `https://xienshane.itch.io/chroma`, repo `https://github.com/johannn07/Chroma` | `chroma-1…6.webp` from the legacy repo |
| `launchup` | LaunchUp Enhanced | Full-stack Developer · Capstone project | | TypeScript, SvelteKit, NestJS, PostgreSQL, Neon, pgvector, Gemini, Tesseract.js | RAG pipeline over a verified rubric corpus with pgvector to cut hallucinations; adversarial prompting and score normalization against leniency bias; Tesseract.js OCR for handwritten, photographed and PDF proposals | live `https://launchup-enhanced.vercel.app`, repo `https://github.com/johannn07/launchup` | screenshot of the live site |
| `cookbook` | CookBook | Full-stack Developer · Solo project | | Spring Boot, Java, React, Kotlin, PostgreSQL, Cloudinary | One Spring Boot REST API powers a React web app and a Kotlin Android app; JWT and Google OAuth2 sign-in with email verification; public share links and an admin dashboard | live `https://cook-book-mu-flame.vercel.app/`, repo `https://github.com/johannn07/IT342_G5_Besanez_CookBook` | screenshot of the live site |

The old site also listed a "Best Visuals" award for Chroma. Your CV lists only Champion and People's Choice. **Confirm before adding the third badge.**

**Tech stack** (`src/content/techStack.ts`, from the CV's Technical Skills; every project tech must appear here):

- **Languages:** TypeScript, JavaScript, Java, C, Python, Kotlin, GDScript, HTML/CSS
- **Frameworks:** React, Next.js, SvelteKit, NestJS, Spring Boot, Django, Tailwind CSS
- **Databases:** PostgreSQL, MySQL, Supabase, Neon, pgvector
- **Cloud & Deployment:** AWS, Vercel, Render, Cloudinary, SendGrid
- **AI:** Gemini, ChatGPT, Claude, DeepSeek, Tesseract.js
- **Tools:** Git, GitHub, VS Code, Godot, Android Studio

## File Structure

```
My-Portfolio/                 (repo root after the legacy code moves to branch legacy-nextjs)
  index.html                  root div; inline <head> script applies the saved theme before first paint
  vite.config.ts              base '/My-Portfolio/', react plugin, vitest config (jsdom, setupFiles)
  .github/workflows/deploy.yml  on push to main: npm ci → npm test → npm run build → deploy-pages
  public/
    profile/me.webp, profile/still-me.webp
    projects/<slug>-<n>.webp
    files/John-Anthony-Besanez-Resume.pdf, files/John-Anthony-Besanez-CV.pdf
    favicon.svg
  src/
    main.tsx, App.tsx         App = Header + 6 sections + Footer inside ToastProvider
    content/  types.ts  profile.ts  about.ts  techStack.ts  projects.ts
    lib/      asset.ts  theme.ts  content.ts  github.ts  contact.ts  photos.ts
    hooks/    useTheme.ts  useReveal.ts  useActiveSection.ts
    components/  Header/ Section/ Hero/ PhotoSwap/ ThemeToggle/ About/ TechStack/
                 Projects/ ProjectCard/ GitHubRepos/ ContactForm/ Toast/ Footer/
                 (each: X.tsx + X.module.css, + X.test.tsx where listed)
    styles/   tokens.css  global.css
  README.md
```

## Review Focus

1. **The GitHub API fails** (403 rate limit at 60 requests/hour per IP, offline, unknown user). Show "Couldn't load repositories right now." plus a link to `https://github.com/johannn07`. No blank section and no spinner that never stops. → Task 6 tests.
2. **A new content entry has a typo**: missing image or PDF file, duplicate slug, project tech not in the tech stack, a non-`https` link. The tests name the bad entry, so `npm test` and the deploy workflow both fail. → Task 3 tests.
3. **`localStorage` throws** (private mode, blocked storage). The theme toggle and photo swap still work for the session, with no uncaught error. → Task 2 tests.
4. **Whitespace-only fields or a malformed email (`a@b`, `a @b.com`).** Inline errors, no toast, focus on the first invalid field. A valid submit clears the form. → Task 7 tests.
5. **The live site under `/My-Portfolio/`.** PDFs, photos and project images load with no 404s on a 360 px phone. Opening `…/My-Portfolio/#projects` lands below the sticky header. → Tasks 8 and 9, checked in the browser.

---

### Task 1: Back up the old site, scaffold, deploy pipeline and layout shell

**Files:**
- Create: Vite React-TS project at the repo root, `vite.config.ts`, `src/styles/*`, `src/lib/asset.ts`, `src/components/{Section,Header,Footer}/*`, `src/hooks/useActiveSection.ts`, `src/App.tsx`, `.github/workflows/deploy.yml`
- Delete: the `portfolio/` Next.js folder and the old root `README.md`, after the backup
- Test: `src/lib/asset.test.ts`, `src/components/Header/Header.test.tsx`

**Interfaces:**
- Produces:
  - `SECTIONS = [{ id: 'home', label: 'Home' }, { id: 'about', label: 'About' }, { id: 'stack', label: 'Tech Stack' }, { id: 'projects', label: 'Projects' }, { id: 'github', label: 'GitHub' }, { id: 'contact', label: 'Contact' }] as const` in `src/components/Section/sections.ts`
  - `<Section id label index children>`, which renders `<section id aria-labelledby>`, the mono label `0{index} · {label}`, and an `<h2>`
  - `asset(path: string): string`
  - `useActiveSection(ids: string[]): string`

- [ ] **Step 1: Back up and clear the repo.**
  - Clone `johannn07/My-Portfolio` into `C:\Users\John Anthony\Projects\Github\Projects\My-Portfolio`.
  - `git switch -c legacy-nextjs && git push -u origin legacy-nextjs && git switch main`
  - Copy `portfolio/public/projects/chroma-*.png` and `portfolio/public/me.jpg` out to `assets-staging/`.
  - `git rm -r portfolio README.md`

- [ ] **Step 2: Scaffold and write the failing tests.**
  - Run `npm create vite@latest . -- --template react-ts`.
  - Add dev dependencies `vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom`, the runtime dependency `react-icons`, and the script `"test": "vitest run"`.
  - Tests:
    - `asset('files/x.pdf') === '/My-Portfolio/files/x.pdf'`. A leading slash in the input isn't doubled.
    - `<Header />` renders `johannn` and one `href="#<id>"` link per `SECTIONS` entry.
    - At 360 px, `button[aria-controls="site-nav"]` toggles `aria-expanded`, and clicking a link closes the menu.

- [ ] **Step 3: Run `npm test`.** Expected: FAIL.

- [ ] **Step 4: Implement.**
  - Set the direction with `design-taste-frontend`, held to the Design direction section.
  - `tokens.css`: light tokens in `:root`, dark in `[data-theme="dark"]`.
  - `global.css`: `scroll-behavior: smooth` (off under reduced motion), `section { scroll-margin-top: var(--header-h) }`, a `:focus-visible` accent ring, and a skip link.
  - Header: the active link from `useActiveSection` gets `aria-current="true"`.
  - `deploy.yml`: `configure-pages`, `upload-pages-artifact` (`dist`), `deploy-pages`, with `permissions: pages: write, id-token: write`.

- [ ] **Step 5: Verify and commit.** `npm test` and `npm run build` pass, and `dist/index.html` references `/My-Portfolio/assets/…`. Then `git commit -m "feat: replace Next.js site with Vite React scaffold, tokens, header, deploy workflow"` (the legacy code stays on its branch).

### Task 2: Home, the "Me / Still Me" photo swap, and dark mode

**Files:**
- Create: `src/content/types.ts`, `src/content/profile.ts`, `src/lib/theme.ts`, `src/lib/photos.ts`, `src/hooks/useTheme.ts`, `src/components/{Hero,PhotoSwap,ThemeToggle}/*`, `public/profile/{me,still-me}.webp`
- Modify: `index.html` (inline theme script, `<meta name="theme-color">`)
- Test: `src/lib/theme.test.ts`, `src/lib/photos.test.ts`, `src/components/ThemeToggle/ThemeToggle.test.tsx`, `src/components/PhotoSwap/PhotoSwap.test.tsx`

**Interfaces:**
- Produces:
  - `type Photo = { src: string; label: string; alt: string }`
  - `type Profile = { name: string; handle: string; roles: string[]; bio: string; location: string; photos: Photo[]; links: { label: string; href: string; icon?: IconType }[] }`
  - `resolveTheme(stored: string | null, prefersDark: boolean): 'light' | 'dark'`
  - `nextTheme(t: 'light' | 'dark'): 'light' | 'dark'`
  - `safeStorage(s: Pick<Storage, 'getItem' | 'setItem'>): { get(k: string): string | null; set(k: string, v: string): void }`. Never throws.
  - `nextPhotoIndex(current: number, count: number): number`. Wraps around: `(current + 1) % count`, and `0` when `count <= 1`.
  - `useTheme(): ['light' | 'dark', () => void]`. Storage key `'theme'`; sets `document.documentElement.dataset.theme`.
  - `<PhotoSwap photos={Photo[]} />`

- [ ] **Step 1: Write the failing tests**
  - Theme:
    - `resolveTheme('dark', false) === 'dark'`, `resolveTheme('light', true) === 'light'`, `resolveTheme(null, true) === 'dark'`, `resolveTheme('purple', false) === 'light'`
    - `nextTheme('light') === 'dark'`
    - A storage whose `getItem` and `setItem` throw gives `.get` → `null`, and `.set` doesn't throw. *(Review Focus 3)*
    - `<ThemeToggle />`: a click flips `dataset.theme`, and `aria-label` goes from `"Switch to dark theme"` to `"Switch to light theme"`.
  - Photo swap:
    - `nextPhotoIndex(0, 2) === 1`, `nextPhotoIndex(1, 2) === 0`, `nextPhotoIndex(0, 1) === 0`
    - `<PhotoSwap photos={[me, stillMe]} />` shows the `me` image and a visible caption "Me". The button is labelled `"Show next photo: Still Me"`; a click shows the still-me image and the caption "Still Me".
    - With one photo, no button is rendered.

- [ ] **Step 2: Run `npm test`.** Expected: FAIL.

- [ ] **Step 3: Implement.**
  - ✍️ **You write `resolveTheme`, `nextTheme` and `nextPhotoIndex` (about 8 lines).**
  - Export the two photos at 600×600 WebP, cropping still-me as given in Content.
  - Hero: the PhotoSwap (round-cornered square; both images preloaded; crossfade 200 ms; the caption chip under it reads `Me` or `Still Me`, mono, with a ↻ icon), `<h1>John Anthony S. Besañez</h1>`, the handle `@johannn`, the roles joined by ` · `, the bio, link icons, and the buttons "View projects" (→ `#projects`) and "Download résumé" (→ the Résumé PDF).
  - The inline head script repeats `resolveTheme` in about 3 lines so there's no flash of the wrong theme.

- [ ] **Step 4: Run `npm test`.** Expected: PASS. In the browser, toggle the theme and reload to confirm it persists; click the photo to swap it.

- [ ] **Step 5: Commit.** `git commit -m "feat: hero with Me/Still Me photo swap and persisted dark mode"`

### Task 3: Content model, guard tests and the Tech Stack section

**Files:**
- Create: `src/content/{techStack,projects,about}.ts` (data only), `src/lib/content.ts`, `src/components/TechStack/*`, `public/files/*.pdf`, `public/projects/*.webp` (Chroma from the legacy repo; LaunchUp and CookBook as placeholders until Task 4)
- Modify: `src/content/types.ts`
- Test: `src/lib/content.test.ts`, `src/content/content.test.ts`, `src/components/TechStack/TechStack.test.tsx`

**Interfaces:**
- Produces:
  - `type TechItem = { name: string; icon?: IconType }`
  - `type TechGroup = { group: string; items: TechItem[] }`
  - `type Project = { slug: string; title: string; role: string; context: string; summary: string; highlights: string[]; badges?: string[]; tech: string[]; images: string[]; liveUrl?: string; liveLabel?: 'Live demo' | 'Play'; repoUrl?: string; year: number; featured?: boolean }`. `images[0]` is the cover.
  - `type Job = { title: string; org: string; period: string; points: string[] }`
  - `type School = { name: string; program: string; period: string; notes?: string[] }`
  - `type Cert = { name: string; issuer: string; date: string }`, where `date` is `'YYYY-MM'`
  - `type Download = { label: string; note: string; file: string }`
  - `about: { experience: Job[]; education: School[]; certifications: Cert[]; downloads: Download[] }`
  - `sortProjects(p: Project[]): Project[]`: featured first, then `year` descending, then `title`
  - `sortCerts(c: Cert[]): Cert[]`: `date` descending
  - `findMissingTech(projects: Project[], groups: TechGroup[]): { slug: string; tech: string }[]`, case-insensitive
  - `publicFileExists(path: string): boolean`, used by the tests only (`fs.existsSync('public/' + path)`)

- [ ] **Step 1: Copy the files in.**
  - CV PDF → `public/files/John-Anthony-Besanez-CV.pdf`
  - Resume PDF → `public/files/John-Anthony-Besanez-Resume.pdf`
  - The 6 Chroma PNGs → `public/projects/chroma-{1..6}.webp`, 1600 px wide
  - Placeholders `launchup-1.webp` and `cookbook-1.webp` (1200×750, `--surface` background, title in `--accent`)

- [ ] **Step 2: Write the failing tests**
  - `sortProjects`: featured 2024 comes before non-featured 2026, and year ties sort by title A→Z. `sortCerts` puts `2026-11` before `2026-10`.
  - `findMissingTech([{ slug: 'x', tech: ['React', 'Rust'] }], [{ group: 'F', items: [{ name: 'react' }] }])` equals `[{ slug: 'x', tech: 'Rust' }]`.
  - Content guard tests, run on the real data *(Review Focus 2)*:
    - `projects.length >= 2`
    - slugs are unique and match `/^[a-z0-9-]+$/`
    - every `images[]` file exists
    - each project has `liveUrl` or `repoUrl`, and every URL starts with `https://`
    - `findMissingTech(projects, techStack)` is `[]`
    - no tech name appears twice across groups
    - every `about.downloads[].file` exists
    - every cert `date` matches `/^\d{4}-\d{2}$/`
    - every `profile.photos[].src` exists
    - each failure message names the bad entry
  - `<TechStack />` renders 6 group headings and one item per tech, and icons have `aria-hidden="true"`.

- [ ] **Step 3: Run `npm test`.** Expected: FAIL.

- [ ] **Step 4: Implement.**
  - Fill the data files from the Content section. Put a 3-line "how to add an entry" comment at the top of each.
  - Tech logos come from `react-icons/si`; items without one show the name only.
  - TechStack layout: Grid `repeat(auto-fit, minmax(min(100%, 14rem), 1fr))`, with mono chips whose border turns accent on hover.

- [ ] **Step 5: Verify and commit.** `npm test` passes. Temporarily add `'Rust'` to a project and confirm the failure names `chroma` and `Rust`, then revert. `git commit -m "feat: typed content model, guard tests, tech stack section"`

### Task 4: Projects section and real screenshots

**Files:**
- Create: `src/components/{Projects,ProjectCard}/*`
- Replace: `public/projects/launchup-1.webp` and `cookbook-1.webp` with screenshots captured from the live demos
- Test: `src/components/ProjectCard/ProjectCard.test.tsx`

**Interfaces:**
- Consumes: `Project`, `projects`, `sortProjects` (Task 3), `asset` (Task 1).
- Produces: `<ProjectCard project={Project} />`, and `<Projects />`, which renders `sortProjects(projects)`.

- [ ] **Step 1: Write the failing tests**
  - The card renders:
    - an `<h3>` title, the role and context line, and the summary
    - one `<li>` per highlight and one per tech
    - badges as text, e.g. `🏆 Champion`, with the emoji `aria-hidden`
    - the cover `<img loading="lazy" width height alt="Screenshot of {title}">`
    - links labelled by `liveLabel` (default "Live demo") and "Source code", each with `target="_blank"` and `rel="noopener noreferrer"`
  - Chroma's live link reads "Play".
  - A project without `liveUrl` renders no live link.

- [ ] **Step 2: Run `npm test`.** Expected: FAIL.

- [ ] **Step 3: Implement.**
  - Card grid: 1 column under 640 px, 2 columns at 640 px and up, and 3 at 1100 px and up once there are more than 4 projects.
  - Cover: `aspect-ratio: 16/10; object-fit: cover`.
  - Hover: a 2 px lift plus an accent border (transform and colors only).
  - Highlights show the first 2 and use a native `<details>` "More" for the rest.
  - In the built-in browser, open the two live demos at 1280×800. Wait up to 60 s, since LaunchUp's backend sleeps between visits. Save each screenshot as `<slug>-1.webp`, 1600 px wide.

- [ ] **Step 4: Run `npm test`.** Expected: PASS.

- [ ] **Step 5: Commit.** `git commit -m "feat: projects section with live-site screenshots"`

### Task 5: About section with experience, education, certifications and downloads

**Files:**
- Create: `src/components/About/*`
- Test: `src/components/About/About.test.tsx`

**Interfaces:**
- Consumes: `about`, `sortCerts` (Task 3), `asset` (Task 1).
- Produces: `<About />`

- [ ] **Step 1: Write the failing tests**
  - Renders "IT Intern" and "Ollopa Corporation", and both schools.
  - Renders certifications newest first, with the first being "AWS Academy Graduate – Generative AI".
  - Renders 2 download links. Each `href` ends with its PDF file name and has the `download` attribute, and the visible text includes the label and note: "Résumé · 1 page · PDF", "Full CV · 3 pages · PDF".

- [ ] **Step 2: Run `npm test`.** Expected: FAIL.

- [ ] **Step 3: Implement.**
  - Two columns at 900 px and up: Experience and Education on the left; Certifications (a compact list of name, issuer and month) and a "Résumé & CV" card with two buttons on the right. One column below 900 px.
  - Each download button also gets a small "View" link that opens the PDF in a new tab, without the `download` attribute.

- [ ] **Step 4: Run `npm test`.** Expected: PASS. In the browser, both PDFs download and open.

- [ ] **Step 5: Commit.** `git commit -m "feat: about section with experience, certifications and CV downloads"`

### Task 6: Live GitHub repositories

**Files:**
- Create: `src/lib/github.ts`, `src/components/GitHubRepos/*`
- Test: `src/lib/github.test.ts`, `src/components/GitHubRepos/GitHubRepos.test.tsx`

**Interfaces:**
- Consumes: `projects` (Task 3).
- Produces:
  - `type RepoCard = { name: string; description: string; language: string | null; stars: number; url: string; pushedAt: string }`
  - `toRepoCards(api: GitHubRepo[], opts?: { limit?: number; exclude?: string[] }): RepoCard[]`. Default limit 6. Drops forks and any name in `exclude` (case-insensitive), sorts by `pushed_at` descending, and maps `description: null` → `'No description'`.
  - `fetchRepos(user: string, fetchImpl?: typeof fetch): Promise<{ ok: true; repos: GitHubRepo[] } | { ok: false; reason: 'rate-limit' | 'not-found' | 'network' }>`. Calls `https://api.github.com/users/${user}/repos?sort=pushed&per_page=100`. 403 or 429 → `'rate-limit'`, 404 → `'not-found'`, a thrown error → `'network'`.
  - `<GitHubRepos user="johannn07" />`. Its `exclude` list is the repo names parsed from `projects[].repoUrl` plus `'My-Portfolio'` and `'johannn07'` (the profile README repo).

- [ ] **Step 1: Write the failing tests**
  - `toRepoCards` with a fork, `My-Portfolio`, `launchup` (excluded) and 8 others returns 6, newest first, with none excluded.
  - Null description or language → `'No description'` / `null`. `toRepoCards([])` is `[]`.
  - `fetchRepos` with fake fetches: 403 → `rate-limit`, 404 → `not-found`, a throw → `network`, 200 → `ok`. *(Review Focus 1)*
  - Component:
    - shows "Loading repositories…", then cards
    - on failure, shows "Couldn't load repositories right now." with a link to `https://github.com/johannn07`
    - with no repos, shows "No other public repositories yet."
    - the status element has `aria-live="polite"`

- [ ] **Step 2: Run `npm test`.** Expected: FAIL.

- [ ] **Step 3: Implement.** ✍️ **You write `toRepoCards` (about 8 lines).** Fetch in `useEffect` with an `AbortController`. Compact cards show the name, description, a language dot and ★ stars.

- [ ] **Step 4: Run `npm test`.** Expected: PASS. In the browser, set DevTools to offline, reload, and the fallback shows.

- [ ] **Step 5: Commit.** `git commit -m "feat: live GitHub repositories with fallback"`

### Task 7: Contact form with success alert

**Files:**
- Create: `src/lib/contact.ts`, `src/components/{ContactForm,Toast}/*`
- Test: `src/lib/contact.test.ts`, `src/components/ContactForm/ContactForm.test.tsx`

**Interfaces:**
- Produces:
  - `validateContact(v: { name: string; email: string; message: string }): { valid: boolean; errors: Partial<Record<'name' | 'email' | 'message', string>> }`
  - `useToast(): { show(message: string): void }`
- Rules (values trimmed first): name required, max 80 chars. Email must match `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`. Message 10–1000 chars.
- Copy:
  - `'Please enter your name.'`
  - `'Please enter a valid email, like name@example.com.'`
  - `'Please write at least 10 characters.'`
  - success: `` `Thanks, ${name}! Your message was sent.` ``
- Beside the form: "Or reach me directly", followed by the email, LinkedIn and GitHub links from `profile.links`.

- [ ] **Step 1: Write the failing tests** *(Review Focus 4)*
  - Blank or whitespace-only values → three errors.
  - `'a@b'` and `'a @b.com'` → an email error.
  - `'short'` → a message error.
  - `{ name: ' Ana ', email: 'ana@example.com', message: 'Hello there, nice site!' }` → valid.
  - Component, with user-event: an empty submit shows 3 errors, sets `aria-invalid`, and focuses the name field. A valid submit shows the toast (`role="status"`) and clears the fields.

- [ ] **Step 2: Run `npm test`.** Expected: FAIL.

- [ ] **Step 3: Implement.** Labels with `htmlFor`, plus `name`, `autoComplete` (`name`, `email`, `off`) and `type="email"` on each field. Set `spellCheck={false}` on email and `noValidate` on the form. Errors link to their fields via `aria-describedby`. The toast auto-hides after 4 s.

- [ ] **Step 4: Run `npm test`.** Expected: PASS.

- [ ] **Step 5: Commit.** `git commit -m "feat: contact form with validation and success toast"`

### Task 8: Motion, polish and review pass

**Files:**
- Create: `src/hooks/useReveal.ts`
- Modify: component CSS modules, `global.css`, plus whatever the reviews flag
- Test: `src/hooks/useReveal.test.tsx`

**Interfaces:**
- Produces: `useReveal<T extends Element>(): (el: T | null) => void`. An IntersectionObserver (threshold 0.15) adds `is-visible` once, then unobserves. Under reduced motion or with no IntersectionObserver, the class is added immediately.

- [ ] **Step 1: Write the failing test.** With no `IntersectionObserver`, the class is added immediately. With reduced motion, it's also added immediately.

- [ ] **Step 2: Implement motion with `emil:animate` and `emil:choreograph`.**
  - Hero intro: photo, name, roles and buttons fade and rise 12 px, staggered 60 ms, total ≤ 600 ms.
  - Photo swap: crossfade plus a 0.98 → 1 scale, 200 ms.
  - Section reveal: opacity plus `translateY(16px)`, 400 ms, `cubic-bezier(.2,.8,.2,1)`.
  - Hovers: 150–200 ms. Never use `transition: all`.
  - Run `npm test` and expect PASS.

- [ ] **Step 3: Run the reviews and fix every finding.**
  - `/web-design-guidelines src/` should report zero findings.
  - `/impeccable audit`: fix anything rated high.
  - `emil:review-animations`.
  - `emil:break-ui` on ProjectCard, About and TechStack: a 60-character title, 12 tech chips, 15 certifications, a missing image.

- [ ] **Step 4: Check in the built-in browser.**
  - Run `npm run build && npm run preview`, then view at 360, 768 and 1280 px, in light and dark.
  - At each width, `scrollWidth <= innerWidth` and the menu works.
  - `/My-Portfolio/#projects` lands below the header. Both PDFs download. *(Review Focus 5)*
  - With reduced motion emulated, all content is visible right away.
  - Lighthouse on mobile: Accessibility ≥ 95, Performance ≥ 90.

- [ ] **Step 5: Commit.** `git commit -m "feat: motion and polish; fixes from design review"`

### Task 9: Deploy, README and submission bundle

**Files:**
- Create: `README.md`, `docs/screenshots/{desktop-light,mobile-dark}.png`

- [ ] **Step 1: Push and switch on Pages.**
  - `git push origin main`
  - `gh api -X POST repos/johannn07/My-Portfolio/pages -f build_type=workflow`
  - `gh repo edit johannn07/My-Portfolio --homepage https://johannn07.github.io/My-Portfolio/ --description "Personal portfolio of John Anthony S. Besañez — full-stack & game developer"`

- [ ] **Step 2: Watch the deploy.** `gh run watch` should show tests, build and deploy all passing.

- [ ] **Step 3: Check the live site.** `https://johannn07.github.io/My-Portfolio/` returns 200. In the browser, no asset or PDF 404s, the theme persists, the photo swaps, repos load, the toast works, and a hard refresh on `#contact` works.

- [ ] **Step 4: Write `README.md`.** Include:
  - short description
  - technologies used
  - setup: `npm ci`, `npm run dev`, `npm test`, `npm run build`
  - **live link**
  - screenshots
  - "Adding a project / technology / certification", pointing at `src/content/`
  - a table mapping each challenge requirement to the component that meets it
  - a note that the June Next.js version lives on branch `legacy-nextjs`

  Commit and push. Then run `git archive -o My-Portfolio.zip HEAD`.

- [ ] **Step 5: Hand off for submission.** Upload the ZIP to Google Drive (with your OK, through the Drive connector, or you upload it yourself) and set the link to "Anyone with the link". **You fill in and send the challenge submission form.**

## Execution notes

- Build in `C:\Users\John Anthony\Projects\Github\Projects\My-Portfolio` (a fresh clone), not this session's temporary folder.
- The source photos are saved in `assets-staging/` in this session's folder; Task 1 copies them into the repo.
- The ✍️ steps (Tasks 2 and 6) are yours to write. Say if you'd rather I write them.
- Inspiration sources: Colorlib "21 Best Developer Portfolios" (2026), Scrimba "10 minimal portfolio examples", the Simplefolio teal template (reference only; the palette above is our own).
