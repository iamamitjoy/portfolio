import { useEffect, useRef, useState } from 'react'

function initials(name) {
  return name
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function SkillLogo({ skill, folder }) {
  const [failed, setFailed] = useState(false)
  const imgRef = useRef(null)

  // Catches images that failed to load before the page became interactive
  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth === 0) setFailed(true)
  }, [])

  return (
    <span
      className={`skill-logo${skill.photo ? ' is-photo' : ''}${skill.flag ? ' has-flag' : ''}`}
      aria-hidden="true"
    >
      {skill.image && !failed ? (
        <img
          ref={imgRef}
          src={`/assets/${folder}/${skill.image}`}
          alt=""
          width="64"
          height="64"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="skill-logo-fallback">{initials(skill.name)}</span>
      )}

      {skill.flag && (
        <img
          className="skill-logo-flag"
          src={`/assets/${folder}/${skill.flag}`}
          alt=""
          width="20"
          height="14"
          loading="lazy"
          decoding="async"
        />
      )}
    </span>
  )
}

function handlePointerMove(event) {
  const tile = event.currentTarget
  const rect = tile.getBoundingClientRect()
  tile.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  tile.style.setProperty('--my', `${event.clientY - rect.top}px`)
}

export default function SkillTiles({ items, folder }) {
  return (
    <ul className="skill-tiles">
      {items.map((item, i) => (
        <li
          key={item.name}
          className={`skill-tile${item.url ? ' is-link' : ''}`}
          style={{ '--i': i }}
          onPointerMove={handlePointerMove}
        >
          <SkillLogo skill={item} folder={folder} />
          <span className="skill-tile-name">
            {item.url ? (
              <a
                className="skill-tile-link"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.name}
              </a>
            ) : (
              item.name
            )}
          </span>
          {item.use && <span className="skill-tile-use">{item.use}</span>}
        </li>
      ))}
    </ul>
  )
}
