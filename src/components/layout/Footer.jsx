import { profile } from '../../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-line/80 bg-ice/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-8 text-center text-xs text-body/90 sm:flex-row sm:px-8 sm:py-9 sm:text-left sm:text-sm">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          {profile.degree} · {profile.school}
        </p>
      </div>
    </footer>
  )
}
