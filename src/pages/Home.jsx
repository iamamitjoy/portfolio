import { SocialLinks } from '../components/Links'
import { MAILTO, SITE } from '../data/site'
import Button from '../components/Button'

export default function Home() {
  return (
    <section className="hero page-panel">
      <div className="hero-content">
        <p className="eyebrow">Hello, I'm</p>
        <h1>{SITE.name}</h1>
        <h2>{SITE.role}</h2>
        <p className="hero-about">{SITE.about}</p>
        <div className="hero-actions">
          <Button href="/research" icon="arrow" iconPosition="end">
            View my Academic Works
          </Button>
          <Button variant="secondary" href={MAILTO} icon="email">
            Let's connect
          </Button>
        </div>
      </div>

      <div className="hero-visual">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <img
          className="avatar"
          src="/assets/profile.jpg"
          alt={SITE.name}
          width="894"
          height="894"
          fetchPriority="high"
        />
      </div>
    </section>
  )
}
