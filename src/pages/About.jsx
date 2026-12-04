import PageSection from '../components/PageSection'
import { SITE } from '../data/site'

const FACTS = [
  ['Name', SITE.name],
  ['AKA', SITE.shortName],
  ['Role', SITE.role],
  ['Location', SITE.location],
  ['Email', SITE.email],
]

export default function About() {
  return (
    <PageSection id="about">
      <div className="about-grid">
        <div>
          <p className="about-lead">{SITE.aboutLong || SITE.about}</p>
          <p className="about-lead">
            I build with HTML, CSS, JavaScript and WordPress, write code in Python and C++, and I'm especially interested in cryptography, steganography and cybersecurity. You can see my full list of <a href="/skills">skills</a>. When I'm not working, you'll find me travelling around Bangladesh, playing video games, or enjoying a game of cricket or chess. Read more about my <a href="/hobbies">hobbies</a>.
          </p>
        </div>
        <div className="info-card">
          {FACTS.map(([label, value]) => (
            <div key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      </div>
    </PageSection>
  )
}
