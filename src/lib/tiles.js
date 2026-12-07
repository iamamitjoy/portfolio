import { useEffect, useRef, useState } from 'react'

export function initials(name = '') {
  return name
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function handlePointerMove(event) {
  const tile = event.currentTarget
  const rect = tile.getBoundingClientRect()
  tile.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  tile.style.setProperty('--my', `${event.clientY - rect.top}px`)
}

// Catches images that failed to load before React hydrated the page
// (onError never fires for those), plus any failures after hydration.
export function useImageFallback() {
  const [failed, setFailed] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth === 0) setFailed(true)
  }, [])

  return { failed, imgRef, onError: () => setFailed(true) }
}
