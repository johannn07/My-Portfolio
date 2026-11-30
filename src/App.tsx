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
import { useReveal } from './hooks/useReveal'
import { useScrollToHash } from './hooks/useScrollToHash'
import { useRoute } from './lib/router'

function Home() {
  // Runs each time Home mounts — on first load and when coming back from a project page.
  useScrollToHash()
  return (
    <>
      <Hero />
      <About />
      <TechStack />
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
      <main id="main" tabIndex={-1}>
        {route.name === 'project' ? <ProjectPage key={route.slug} slug={route.slug} /> : <Home />}
      </main>
      <Footer />
    </ToastProvider>
  )
}
