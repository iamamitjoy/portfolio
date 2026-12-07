import { initials, useImageFallback } from '../lib/tiles'

export default function TileLogo({ src, name, photo, icon }) {
  const { failed, imgRef, onError } = useImageFallback()

  return (
    <span className={`skill-logo${photo ? ' is-photo' : ''}`} aria-hidden="true">
      {src && !failed ? (
        <img
          ref={imgRef}
          src={src}
          alt=""
          width="64"
          height="64"
          loading="lazy"
          decoding="async"
          onError={onError}
        />
      ) : (
        icon ?? <span className="skill-logo-fallback">{initials(name)}</span>
      )}
    </span>
  )
}
