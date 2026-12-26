import { useEffect, useState } from 'react'
import Icon from '../ui/Icon'
import PixelAccent from '../ui/PixelAccent'
import useBodyScrollLock from '../../hooks/useBodyScrollLock'
import { profile } from '../../data/profile'

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'creative', label: 'Creative Works' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ active, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const isDark = theme === 'dark'

  useBodyScrollLock(open)

  // Close mobile menu on Escape or when resizing to desktop width.
  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize, { passive: true })
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const linkClass = (id) =>
    `btn-press inline-flex items-center rounded-full px-3.5 py-1.5 text-sm hover:-translate-y-px ${
      active === id
        ? 'bg-peri-100/90 font-semibold text-brand shadow-xs ring-1 ring-peri-200/70'
        : 'font-medium text-body hover:bg-peri-50 hover:text-ink'
    }`

  const themeButton = (
    <button
      type="button"
      onClick={onToggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
      className="btn-press grid h-10 w-10 place-items-center rounded-full bg-peri-50 text-brand ring-1 ring-peri-200/70 hover:scale-105 hover:bg-peri-100 hover:shadow-soft md:h-9 md:w-9"
    >
      <Icon name={isDark ? 'Sun' : 'Moon'} className="h-[17px] w-[17px]" />
    </button>
  )

  return (
    <>
      {/* Translucent backdrop behind the open mobile drawer */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-30 bg-slate-950/35 backdrop-blur-[2px] transition-opacity duration-300 md:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <header
        className="pointer-events-none fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-6"
        style={{ right: 'var(--scrollbar-comp, 0px)' }}
      >
        <div className="pointer-events-auto relative mx-auto h-14 max-w-5xl rounded-2xl border border-line/80 bg-surface/85 shadow-soft backdrop-blur-xl transition-colors">
          <nav
            aria-label="Main navigation"
            className="flex h-full items-center justify-between px-3.5 sm:px-5"
          >
            <a
              href="#home"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-[44px] items-center gap-2 text-base font-bold tracking-tight text-ink transition hover:text-brand sm:gap-2.5 sm:text-lg"
              aria-label={`${profile.name}, home`}
            >
              <PixelAccent variant="inline" />
              <span>{profile.name.split(' ')[0]}</span>
            </a>

            <div className="flex items-center gap-2 sm:gap-3">
              <ul className="hidden items-center gap-1 md:flex">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={linkClass(item.id)}
                      aria-current={active === item.id ? 'true' : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              {themeButton}
              <button
                type="button"
                className="btn-press grid h-10 w-10 place-items-center rounded-xl text-ink ring-1 ring-line hover:bg-peri-50 md:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                onClick={() => setOpen((o) => !o)}
              >
                <Icon name={open ? 'X' : 'Menu'} className="h-5 w-5" />
              </button>
            </div>
          </nav>

          {/* Animated mobile menu dropdown */}
          <div
            id="mobile-menu"
            aria-hidden={!open}
            className={`absolute inset-x-0 top-full mt-2 origin-top overflow-hidden rounded-2xl border border-line/80 bg-surface/95 shadow-lift backdrop-blur-xl transition-all duration-300 ease-out md:hidden ${
              open
                ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
                : 'pointer-events-none -translate-y-2 scale-[0.98] opacity-0'
            }`}
          >
            <ul className="space-y-1 p-3">
              {navItems.map((item) => {
                const isActive = active === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      tabIndex={open ? 0 : -1}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-sm transition ${
                        isActive
                          ? 'bg-peri-100/90 font-semibold text-brand ring-1 ring-inset ring-peri-200/70'
                          : 'font-medium text-ink hover:bg-peri-50'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="h-2 w-2 rounded-[2px] bg-gradient-to-br from-sky-accent to-brand"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </header>
    </>
  )
}
