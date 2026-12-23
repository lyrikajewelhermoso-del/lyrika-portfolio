import { isPlaceholder } from '../../utils/placeholder'

/** Shows an image, or a clearly labelled placeholder frame if none was provided. */
export default function ImageFrame({ src, alt, label = 'Image placeholder', className = '', gray = false }) {
  if (src) {
    return (
      <img
        src={src}
        alt={isPlaceholder(alt) ? '' : alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
      />
    )
  }
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex h-full w-full flex-col items-center justify-center gap-1 ${gray ? 'bg-peri-100' : 'bg-gradient-to-br from-peri-50 to-peri-200/60'} text-center text-sm text-body/70 ${className}`}
    >
      <span className="font-medium">{label}</span>
      <span className="text-xs">Add an image in src/data</span>
    </div>
  )
}
