# John Anthony S. Besañez — Portfolio

Hello! I'm **John Anthony S. Besañez (johannn)**, a full-stack and game developer and 4th-year BSIT student at Cebu Institute of Technology – University. Check out my *Personal Portolio*.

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

## Technologies

React 19 · TypeScript · Vite · CSS Modules + custom properties (no CSS framework) · react-icons · Fontsource fonts · Vitest + React Testing Library · GitHub REST API · GitHub Actions · GitHub Pages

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
