import { useEffect, useRef, useState } from 'react'
import Icon from '../components/Icons'
import PageSection from '../components/PageSection'
import { hobbies, twoDigits } from '../data/site'

function initials(name) {
  return name
    .split(/[\s.]+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function RegionFlag({ flag, code, title }) {
  const [failed, setFailed] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth === 0) setFailed(true)
  }, [])

  return (
    <span className="travel-flag" aria-hidden="true">
      {flag && !failed ? (
        <img
          ref={imgRef}
          src={`/assets/hobbies/${flag}`}
          alt=""
          width="28"
          height="20"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="travel-flag-fallback">{code || initials(title)}</span>
      )}
    </span>
  )
}

function HobbyLogo({ item }) {
  const [failed, setFailed] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth === 0) setFailed(true)
  }, [])

  return (
    <span className={`skill-logo${item.photo ? ' is-photo' : ''}`} aria-hidden="true">
      {item.image && !failed ? (
        <img
          ref={imgRef}
          src={`/assets/hobbies/${item.image}`}
          alt=""
          width="64"
          height="64"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : item.icon ? (
        <Icon name={item.icon} />
      ) : (
        <span className="skill-logo-fallback">{initials(item.name)}</span>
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

function TileGrid({ items, startIndex = 0, columns }) {
  return (
    <ul
      className="skill-tiles"
      style={columns ? { '--cols': columns } : undefined}
    >
      {items.map((item, i) => {
        const content = (
          <>
            {item.url && (
              <span className="skill-tile-ext" aria-hidden="true">
                ↗
              </span>
            )}
            <HobbyLogo item={item} />
            <span className="skill-tile-name">{item.name}</span>
            {item.use && <span className="skill-tile-use">{item.use}</span>}
          </>
        )

        return (
          <li
            key={item.name}
            className={`skill-tile${item.url ? ' is-link' : ''}`}
            style={{ '--i': startIndex + i }}
            onPointerMove={handlePointerMove}
          >
            {item.url ? (
              <a
                className="skill-tile-link"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.name} profile (opens in new tab)`}
              >
                {content}
              </a>
            ) : (
              content
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default function Hobbies() {
  return (
    <PageSection id="hobbies" className="skills-section hobbies-section">
      <div className="capability-grid">
        {hobbies.map((group, index) => {
          const totalCount = group.sections
            ? group.sections.reduce((sum, sec) => sum + sec.items.length, 0)
            : group.items.length

          const badgeText =
            group.status ??
            `${totalCount} ${totalCount === 1 ? group.unit : `${group.unit}s`}`

          let runningIndex = 0

          return (
            <article
              className={`capability-card skill-card reveal${group.wide ? ' is-wide' : ''}`}
              key={group.category}
            >
              <div className="capability-card-header">
                <span className="capability-number">{twoDigits(index + 1)}</span>
                <span className="capability-status">
                  <span aria-hidden="true" />
                  {badgeText}
                </span>
              </div>

              <div className="capability-content">
                <h2>{group.category}</h2>
                <p>{group.description}</p>
              </div>

              {group.sections ? (
                <div className="travel-regions">
                  {group.sections.map((section) => {
                    const startIndex = runningIndex
                    runningIndex += section.items.length

                    const sectionBadge =
                      section.badge ??
                      `${section.items.length} ${
                        section.items.length === 1 ? section.unit : `${section.unit}s`
                      }`

                    return (
                      <section className="travel-region-panel" key={section.title}>
                        <div className="travel-region-head">
                          <div className="travel-region-title">
                            <RegionFlag
                              flag={section.flag}
                              code={section.code}
                              title={section.title}
                            />
                            <h3>{section.title}</h3>
                          </div>
                          <span className="travel-region-count">{sectionBadge}</span>
                        </div>

                        <TileGrid
                          items={section.items}
                          startIndex={startIndex}
                          columns={section.columns}
                        />
                      </section>
                    )
                  })}
                </div>
              ) : (
                <TileGrid items={group.items} />
              )}

              <div className="capability-decoration" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </article>
          )
        })}
      </div>
    </PageSection>
  )
}