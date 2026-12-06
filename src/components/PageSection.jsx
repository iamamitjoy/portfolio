import { PAGE_BY_ID } from '../data/site'

export function PageHeading({ id }) {
  const { eyebrow, heading, intro } = PAGE_BY_ID[id]
  return (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="page-title">{heading}</h1>
      {intro && <p className={`${id}-intro`}>{intro}</p>}
    </>
  )
}

export default function PageSection({ id, className = '', children }) {
  return (
    <section className={`section page-panel ${className}`}>
      <div className="section-heading reveal">
        <PageHeading id={id} />
      </div>
      {children}
    </section>
  )
}
