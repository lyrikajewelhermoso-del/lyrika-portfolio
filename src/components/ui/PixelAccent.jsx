/**
 * Subtle pixel-inspired decorative cluster (3x3 micro-squares in lavender & pastel blue).
 * Adds a personalized tech/QA identity without overpowering the minimalist layout.
 */
export default function PixelAccent({ className = '', variant = 'corner' }) {
  if (variant === 'inline') {
    return (
      <span className={`inline-grid grid-cols-2 gap-[3px] ${className}`} aria-hidden="true">
        <span className="h-1.5 w-1.5 rounded-[1px] bg-brand" />
        <span className="h-1.5 w-1.5 rounded-[1px] bg-sky-accent" />
        <span className="h-1.5 w-1.5 rounded-[1px] bg-peri-300" />
        <span className="h-1.5 w-1.5 rounded-[1px] bg-sky-200" />
      </span>
    )
  }

  return (
    <div className={`pointer-events-none grid grid-cols-3 gap-1.5 ${className}`} aria-hidden="true">
      <span className="h-2 w-2 rounded-[2px] bg-peri-300/70" />
      <span className="h-2 w-2 rounded-[2px] bg-sky-200/80" />
      <span className="h-2 w-2 rounded-[2px] bg-transparent" />
      <span className="h-2 w-2 rounded-[2px] bg-sky-accent/40" />
      <span className="h-2 w-2 rounded-[2px] bg-peri-200/80" />
      <span className="h-2 w-2 rounded-[2px] bg-peri-300/45" />
      <span className="h-2 w-2 rounded-[2px] bg-transparent" />
      <span className="h-2 w-2 rounded-[2px] bg-sky-200/60" />
      <span className="h-2 w-2 rounded-[2px] bg-accent/35" />
    </div>
  )
}
