import { links } from '../data/links'
import { GitHubIcon, LinkedInIcon } from './ui/Icon'
import Icon from './ui/Icon'

/** Small round icon buttons. Missing links render as disabled (no fake URLs). */
export default function SocialLinks() {
  const items = [
    { label: 'Email', href: links.email ? `mailto:${links.email}` : '', icon: <Icon name="Mail" /> },
    { label: 'LinkedIn', href: links.linkedin, icon: <LinkedInIcon /> },
    { label: 'GitHub', href: links.github, icon: <GitHubIcon /> },
  ]
  return (
    <ul className="flex items-center gap-3" aria-label="Social links">
      {items.map(({ label, href, icon }) => (
        <li key={label}>
          {href ? (
            <a
              href={href}
              aria-label={label}
              {...(label !== 'Email' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="btn-press grid h-11 w-11 place-items-center rounded-xl bg-surface/90 text-ink shadow-xs ring-1 ring-line hover:-translate-y-1 hover:scale-105 hover:bg-peri-50 hover:text-brand hover:shadow-soft hover:ring-peri-300"
            >
              {icon}
            </a>
          ) : (
            <span
              role="link"
              aria-disabled="true"
              aria-label={`${label} (not added yet)`}
              title={`${label}: coming soon`}
              className="grid h-11 w-11 cursor-not-allowed place-items-center rounded-full bg-peri-50 text-body/50"
            >
              {icon}
            </span>
          )}
        </li>
      ))}
    </ul>
  )
}
