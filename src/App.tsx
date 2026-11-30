import { Header } from './components/Header/Header'
import { Footer } from './components/Footer/Footer'
import { Hero } from './components/Hero/Hero'
import { ThemeToggle } from './components/ThemeToggle/ThemeToggle'
import { About } from './components/About/About'
import { TechStack } from './components/TechStack/TechStack'
import { Projects } from './components/Projects/Projects'
import { GitHubRepos } from './components/GitHubRepos/GitHubRepos'
import { ContactForm } from './components/ContactForm/ContactForm'
import { ToastProvider } from './components/Toast/Toast'
import { useReveal } from './hooks/useReveal'
import { useScrollToHash } from './hooks/useScrollToHash'

export default function App() {
  useReveal()
  useScrollToHash()
  return (
    <ToastProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header actions={<ThemeToggle />} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <GitHubRepos user="johannn07" />
        <ContactForm />
      </main>
      <Footer />
    </ToastProvider>
  )
}
