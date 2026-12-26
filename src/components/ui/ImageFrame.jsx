import { useState } from 'react'
import { isPlaceholder } from '../../utils/placeholder'

/**
 * Shows an image with a smooth pastel skeleton shimmer while loading,
 * or a clearly labelled placeholder frame if none was provided.
 */
export default function ImageFrame({ src, alt, label = 'Image placeholder', className = '', gray = false }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  if (src && !failed) {
    return (
      <div className="relative h-full w-full">
        {!loaded && (
          <div
            aria-hidden="true"
            className="animate-shimmer absolute inset-0 bg-gradient-to-r from-peri-50 via-sky-100/70 to-peri-50 bg-[length:200%_100%]"
          />
        )}
        <img
          src={src}
          alt={isPlaceholder(alt) ? '' : alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
        />
      </div>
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
