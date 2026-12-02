import { Header } from './components/Header/Header'
import { Footer } from './components/Footer/Footer'
import { Hero } from './components/Hero/Hero'
import { ThemeToggle } from './components/ThemeToggle/ThemeToggle'
import { About } from './components/About/About'
import { TechStack } from './components/TechStack/TechStack'
import { Projects } from './components/Projects/Projects'
import { GitHubRepos } from './components/GitHubRepos/GitHubRepos'
import { ContactForm } from './components/ContactForm/ContactForm'
import { ProjectPage } from './components/ProjectPage/ProjectPage'
import { ToastProvider } from './components/Toast/Toast'
import { ScrollSprite } from './components/ScrollSprite/ScrollSprite'
import { CursorFX } from './components/CursorFX/CursorFX'
import { SnapCursor } from './components/SnapCursor/SnapCursor'
import { Ticker } from './components/Ticker/Ticker'
import { profile } from './content/profile'
import { techStack } from './content/techStack'
import { useReveal } from './hooks/useReveal'
import { useScrollToHash } from './hooks/useScrollToHash'
import { useRoute } from './lib/router'

// Words for the reversed band: the first few technologies of each tech-stack group.
const TECH_WORDS = techStack.flatMap((g) => g.items.slice(0, 3).map((t) => t.name))

function Home() {
  // Runs each time Home mounts — on first load and when coming back from a project page.
  useScrollToHash()
  return (
    <>
      <Hero />
      <Ticker words={profile.ticker} />
      <About />
      <TechStack />
      <Ticker words={TECH_WORDS} reverse />
      <Projects />
      <GitHubRepos user="johannn07" />
      <ContactForm />
    </>
  )
}

export default function App() {
  useReveal()
  const route = useRoute()
  return (
    <ToastProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {/* Remount per page so the active-section tracking re-attaches to the home sections. */}
      <Header key={route.name} onHome={route.name === 'home'} actions={<ThemeToggle />} />
      <ScrollSprite />
      <CursorFX />
      <SnapCursor />
      <main id="main" tabIndex={-1}>
        {route.name === 'project' ? <ProjectPage key={route.slug} slug={route.slug} /> : <Home />}
      </main>
      <Footer />
    </ToastProvider>
  )
}
