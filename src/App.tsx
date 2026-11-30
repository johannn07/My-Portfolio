import { Header } from './components/Header/Header'
import { Footer } from './components/Footer/Footer'

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} />
      <Footer />
    </>
  )
}
