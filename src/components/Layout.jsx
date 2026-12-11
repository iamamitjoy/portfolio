import { SocialLinks } from './Links'
import { useEffect, useState } from 'react'
import { NAV_ITEMS, SITE } from '../data/site'

export default function Layout({ pageId, children }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 },
    )
    document.querySelectorAll('.reveal').forEach((element) => {
      // Fix: App.css only hides `.reveal.reveal-pending:not(.visible)`,
      // so the pending class must be added here before observing.
      element.classList.add('reveal-pending')
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="header">
        <a className="brand" href="/">
          <span>{SITE.shortName}</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.path}
              className={pageId === item.id ? 'active' : undefined}
              aria-current={pageId === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

      </header>

      <main id="main" className="page-content" tabIndex={-1}>{children}</main>

      <footer className="site-footer">
        <nav aria-label="Footer navigation" className="footer-nav">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.path}
              aria-current={pageId === item.id ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <section className="footer-connect" aria-labelledby="footer-connect-title">
          <h2 id="footer-connect-title" className="sr-only">
            Connect with Amit Paul Joy
          </h2>
          <SocialLinks className="social-row footer-social" />
        </section>

        <p suppressHydrationWarning>
          © {new Date().getFullYear()} {SITE.shortName}. All rights reserved.
        </p>
      </footer>

    </>
  )
}