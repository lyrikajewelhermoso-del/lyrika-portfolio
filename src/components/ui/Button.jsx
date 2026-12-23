// One button style for the whole site: same height, radius, type and hover.
const variants = {
  primary:
    'bg-gradient-to-b from-brand to-brand-dark text-on-brand shadow-soft ring-1 ring-inset ring-white/15 hover:brightness-110 hover:shadow-[var(--shadow-glow)]',
  secondary:
    'bg-surface/90 text-brand ring-1 ring-inset ring-peri-300/80 shadow-xs hover:bg-peri-50 hover:ring-brand/50 hover:shadow-soft',
  soft:
    'bg-peri-100/90 text-brand ring-1 ring-inset ring-peri-200/70 hover:bg-peri-200/90 hover:ring-peri-300 hover:shadow-soft',
}

const sizes = {
  md: 'h-11 px-5 text-sm',
  sm: 'h-9 px-4 text-sm',
}

export const buttonClass = (variant = 'primary', size = 'md', full = false) =>
  `btn-press group/btn inline-flex items-center justify-center gap-2 rounded-xl font-semibold hover:-translate-y-0.5 [&>svg]:shrink-0 [&>svg]:transition-transform [&>svg]:duration-200 hover:[&>svg]:scale-110 ${sizes[size]} ${variants[variant]} ${full ? 'w-full' : ''}`

/**
 * Button / link.
 * - `href` set      -> renders a link
 * - `onClick` only  -> renders a <button>
 * - neither         -> renders a disabled "Coming soon" button, so no fake link is ever shown
 */
export default function Button({
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  full = false,
  icon,
  children,
  external = false,
  disabledLabel = 'Coming soon',
  download = false,
  ...rest
}) {
  if (!href && onClick) {
    return (
      <button type="button" onClick={onClick} className={buttonClass(variant, size, full)} {...rest}>
        {icon}
        {children}
      </button>
    )
  }
  if (!href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title="Not available yet"
        className={`inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-peri-50 font-semibold text-body/60 ring-1 ring-line/60 ${sizes[size]}`}
      >
        {icon}
        {children}
        <span className="text-xs font-normal">({disabledLabel})</span>
      </span>
    )
  }
  return (
    <a
      href={href}
      className={buttonClass(variant, size, full)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download: true } : {})}
      {...rest}
    >
      {icon}
      {children}
    </a>
  )
}
