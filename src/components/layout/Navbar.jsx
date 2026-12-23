import { useState } from "react";
import Icon from "../ui/Icon";
import PixelAccent from "../ui/PixelAccent";
import { profile } from "../../data/profile";

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "creative", label: "Creative Works" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ active, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const isDark = theme === "dark";

  const linkClass = (id) =>
    `btn-press inline-block rounded-full px-3.5 py-1.5 text-sm hover:-translate-y-px ${
      active === id
        ? "bg-peri-100/90 font-semibold text-brand shadow-xs"
        : "font-medium text-body hover:bg-peri-50 hover:text-ink"
    }`;

  const themeButton = (
    <button
      type="button"
      onClick={onToggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className="btn-press grid h-9 w-9 place-items-center rounded-full bg-peri-50 text-brand ring-1 ring-peri-200/70 hover:scale-105 hover:bg-peri-100 hover:shadow-soft"
    >
      <Icon name={isDark ? "Sun" : "Moon"} className="h-[17px] w-[17px]" />
    </button>
  );

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-4 z-40 px-3 sm:px-6"
      style={{ right: "var(--scrollbar-comp, 0px)" }}
    >
      <div className="pointer-events-auto relative mx-auto h-14 max-w-5xl rounded-2xl border border-line/80 bg-surface/80 shadow-soft backdrop-blur-xl transition-colors">
        <nav
          aria-label="Main navigation"
          className="flex h-full items-center justify-between px-4 sm:px-5"
        >
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-ink transition hover:text-brand"
            aria-label={`${profile.name}, home`}
          >
            <PixelAccent variant="inline" />
            {profile.name.split(" ")[0]}
          </a>

          <div className="flex items-center gap-3">
            <ul className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={linkClass(item.id)}
                    aria-current={active === item.id ? "true" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            {themeButton}
            <button
              type="button"
              className="btn-press grid h-9 w-9 place-items-center rounded-xl text-ink ring-1 ring-line hover:bg-peri-50 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <Icon name={open ? "X" : "Menu"} />
            </button>
          </div>
        </nav>

        {open && (
          <ul
            id="mobile-menu"
            className="absolute inset-x-0 top-full mt-2 space-y-1 rounded-2xl border border-line/80 bg-surface/95 p-3 shadow-lift backdrop-blur-xl md:hidden"
          >
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-4 py-2.5 text-sm transition ${
                    active === item.id
                      ? "bg-peri-100/90 font-semibold text-brand"
                      : "font-medium text-ink hover:bg-peri-50"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}
