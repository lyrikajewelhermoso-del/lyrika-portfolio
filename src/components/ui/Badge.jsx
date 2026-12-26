export default function Badge({ children, tone = 'blue', className = '', style }) {
  const tones = {
    blue: 'bg-peri-50 text-brand ring-peri-200/80',
    sky: 'bg-sky-50 text-sky-accent ring-sky-200/80',
    white: 'bg-surface/90 text-body ring-line',
    gold: 'bg-gradient-to-r from-brand to-accent text-on-brand ring-brand/30 shadow-xs',
  }
  return (
    <span
      style={style}
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs ${tones[tone] ?? tones.blue} ${className}`}
    >
      {children}
    </span>
  )
}
