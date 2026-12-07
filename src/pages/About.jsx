import PageSection from '../components/PageSection'
import { SITE } from '../data/site'

const FACTS = [
  ['Name', SITE.name],
  ['AKA', SITE.shortName],
  ['Role', SITE.role],
  ['Location', SITE.location],
  ['Email', SITE.email],
]

// Split once: at the first . ! or ? that is followed by a capital letter.
function splitLead(text) {
  const match = text.match(/^(.+?[.!?])\s+(?=[A-Z])([\s\S]*)$/)
  return match ? [match[1], match[2]] : [text, '']
}

// First sentence stays large as a headline; the rest is set at a readable body size.
const [LEAD, REST] = splitLead(SITE.aboutLong || SITE.about)

export default function About() {
  return (
    <PageSection id="about">
      <div className="about-grid">
        <div>
          <p className="about-lead">{LEAD}</p>
          {REST && <p className="about-lead about-text">{REST}</p>}
          <p className="about-lead about-text">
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