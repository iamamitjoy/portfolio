import Icon from '../components/Icons'
import PageSection from '../components/PageSection'
import TileLogo from '../components/TileLogo'
import { handlePointerMove, initials, useImageFallback } from '../lib/tiles'
import { hobbies, twoDigits } from '../data/site'

function RegionFlag({ flag, code, title }) {
  const { failed, imgRef, onError } = useImageFallback()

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
          onError={onError}
        />
      ) : (
        <span className="travel-flag-fallback">{code || initials(title)}</span>
      )}
    </span>
  )
}

function TileGrid({ items, startIndex = 0, columns }) {
  return (
    <ul className="skill-tiles" style={columns ? { '--cols': columns } : undefined}>
      {items.map((item, i) => {
        const content = (
          <>
            {item.url && (
              <span className="skill-tile-ext" aria-hidden="true">{'\u2197'}</span>
            )}
            <TileLogo
              src={item.image && `/assets/hobbies/${item.image}`}
              name={item.name}
              photo={item.photo}
              icon={item.icon && <Icon name={item.icon} />}
            />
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