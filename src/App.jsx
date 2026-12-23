import Navbar, { navItems } from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollProgress from './components/ui/ScrollProgress'
import useScrollSpy from './hooks/useScrollSpy'
import useTheme from './hooks/useTheme'
import Hero from './sections/Hero'
import About from './sections/About'
import Portfolio from './sections/Portfolio'
import CreativeWorks from './sections/CreativeWorks'
import Contact from './sections/Contact'

const ids = navItems.map((n) => n.id)

export default function App() {
  const active = useScrollSpy(ids)
  const { theme, toggle } = useTheme()
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:shadow-lift"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar active={active} theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <About />
        <Portfolio />
        <CreativeWorks />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
