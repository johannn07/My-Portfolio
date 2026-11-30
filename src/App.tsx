import { Header } from './components/Header/Header'
import { Footer } from './components/Footer/Footer'
import { Hero } from './components/Hero/Hero'
import { ThemeToggle } from './components/ThemeToggle/ThemeToggle'
import { TechStack } from './components/TechStack/TechStack'
import { Projects } from './components/Projects/Projects'

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header actions={<ThemeToggle />} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <TechStack />
        <Projects />
      </main>
      <Footer />
    </>
  )
}
