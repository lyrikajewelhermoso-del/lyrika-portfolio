import { useEffect, useState } from 'react'
import Navbar, { navItems } from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollProgress from './components/ui/ScrollProgress'
import BackToTop from './components/ui/BackToTop'
import CustomCursor from './components/ui/CustomCursor'
import NotFound from './components/NotFound'
import useScrollSpy from './hooks/useScrollSpy'
import useTheme from './hooks/useTheme'
import Hero from './sections/Hero'
import About from './sections/About'
import Portfolio from './sections/Portfolio'
import CreativeWorks from './sections/CreativeWorks'
import Contact from './sections/Contact'

const ids = navItems.map((n) => n.id)
const noSections = []

function isHomePath(pathname) {
  return pathname === '/' || pathname === '' || pathname === '/index.html'
}

export default function App() {
  const { theme, toggle } = useTheme()
  const [pathname, setPathname] = useState(() => window.location.pathname)
  const active = useScrollSpy(isHomePath(pathname) ? ids : noSections)

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const goHome = () => {
    window.history.pushState({}, '', '/')
    setPathname('/')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  if (!isHomePath(pathname)) {
    return (
      <>
        <CustomCursor />
        <NotFound onGoHome={goHome} />
      </>
    )
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:shadow-lift"
      >
        Skip to content
      </a>
      <CustomCursor />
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
      <BackToTop />
    </>
  )
}
