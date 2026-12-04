import { useEffect, useRef, useState } from 'react'
import PageSection from '../components/PageSection'
import { skills, twoDigits } from '../data/site'

function initials(name) {
  return name
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function SkillLogo({ skill }) {
  const [failed, setFailed] = useState(false)
  const imgRef = useRef(null)

  // Catches images that failed to load before the page became interactive
  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth === 0) setFailed(true)
  }, [])

  return (
    <span className={`skill-logo${skill.photo ? ' is-photo' : ''}`} aria-hidden="true">
      {skill.image && !failed ? (
        <img
          ref={imgRef}
          src={`/assets/skills/${skill.image}`}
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
    </span>
  )
}

function handlePointerMove(event) {
  const tile = event.currentTarget
  const rect = tile.getBoundingClientRect()
  tile.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  tile.style.setProperty('--my', `${event.clientY - rect.top}px`)
}

export default function Skills() {
  return (
    <PageSection id="skills" className="skills-section">
      <div className="capability-grid">
        {skills.map((group, index) => (
          <article
            className={`capability-card skill-card reveal${group.wide ? ' is-wide' : ''}`}
            key={group.category}
          >
            <div className="capability-card-header">
              <span className="capability-number">{twoDigits(index + 1)}</span>
              <span className="capability-status">
                <span aria-hidden="true" />
                {group.skills.length} {group.skills.length === 1 ? 'skill' : 'skills'}
              </span>
            </div>

            <div className="capability-content">
              <h2>{group.category}</h2>
              <p>{group.description}</p>
            </div>

            <ul className="skill-tiles">
              {group.skills.map((skill, i) => (
                <li
                  key={skill.name}
                  className="skill-tile"
                  style={{ '--i': i }}
                  onPointerMove={handlePointerMove}
                >
                  <SkillLogo skill={skill} />
                  <span className="skill-tile-name">{skill.name}</span>
                  {skill.use && <span className="skill-tile-use">{skill.use}</span>}
                </li>
              ))}
            </ul>

            <div className="capability-decoration" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </article>
        ))}
      </div>
    </PageSection>
  )
}
