import { PAGES, SITE, education, skills, social, work } from '../src/data/site.js'
import { execSync } from 'node:child_process'

const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&family=Syne:wght@600;700;800&display=swap'
const GTM_ID = 'GTM-KVGMK4NR'
const PERSON_ID = `${SITE.url}/#person`
const WEBSITE_ID = `${SITE.url}/#website`

const SITEMAP_META = {
  home: { changefreq: 'monthly', priority: '1.0' },
  about: { changefreq: 'yearly', priority: '0.8' },
  research: { changefreq: 'monthly', priority: '0.9' },
  skills: { changefreq: 'yearly', priority: '0.7' },
  education: { changefreq: 'yearly', priority: '0.7' },
  experience: { changefreq: 'yearly', priority: '0.7' },
  hobbies: { changefreq: 'yearly', priority: '0.5' },
  contact: { changefreq: 'yearly', priority: '0.6' },
}

const absolute = (path) => SITE.url + path
const OG_IMAGE = absolute('/og-image.jpg')
const escape = (text) => String(text).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)
const toJson = (data) => JSON.stringify(data, null, 2).replace(/</g, '\\u003c')

const nameParts = SITE.name.split(' ')
const currentJob = work.find((job) => job.current)

const PERSON = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE.name,
  alternateName: SITE.alternateNames,
  jobTitle: SITE.role,
  description: SITE.summary,
  url: absolute('/'),
  image: absolute('/assets/profile.jpg'),
  email: `mailto:${SITE.email}`,
  address: { '@type': 'PostalAddress', addressCountry: SITE.location },
  alumniOf: education.map(({ name, website, schemaType }) => ({
    '@type': schemaType,
    name,
    url: website,
  })),
  hasCredential: education
    .filter((e) => e.schemaType === 'CollegeOrUniversity')
    .map(({ degree, name, website, period }) => ({
      '@type': 'EducationalOccupationalCredential',
      name: degree,
      credentialCategory: 'degree',
      dateCreated: period,
      recognizedBy: { '@type': 'CollegeOrUniversity', name, url: website },
    })),

  ...(currentJob && {
    worksFor: { '@type': 'Organization', name: currentJob.name, sameAs: currentJob.website },
  }),
  knowsAbout: [
    'Information Systems Security',
    ...skills.flatMap((group) => group.skills.map((skill) => skill.name)),
  ],
  sameAs: social.map((link) => link.url),
}

const WEBSITE = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE.name,
  alternateName: SITE.alternateNames,
  url: absolute('/'),
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
}

function gitDate(files) {
  try {
    return (
      execSync(`git log -1 --format=%cI -- ${files.join(' ')}`, {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      }).trim() || null
    )
  } catch {
    return null
  }
}

function toISODateTime(value) {
  if (!value) return null
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? null : d.toISOString()
}

const BUILD_TIME = new Date().toISOString()

function lastUpdated(page) {
  const component =
    page.id === '404'
      ? 'src/pages/NotFound.jsx'
      : `src/pages/${page.id.charAt(0).toUpperCase()}${page.id.slice(1)}.jsx`
  const value =
    toISODateTime(gitDate([component, 'src/data/site.js'])) ||
    toISODateTime(page.updated)

  if (!value) {
    return BUILD_TIME
  }
  return value
}

function structuredData(page) {
  const url = absolute(page.path)
  const isProfile = page.id === 'home' || page.id === 'about'
  const updated = lastUpdated(page)
  const graph = [
    WEBSITE,
    PERSON,
    {
      '@type': isProfile ? 'ProfilePage' : 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: 'en',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': PERSON_ID },
      ...(updated && { dateModified: updated }),
      ...(isProfile && { mainEntity: { '@id': PERSON_ID } }),
    },
  ]

  if (page.id !== 'home' && page.id !== '404') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: absolute('/') },
        { '@type': 'ListItem', position: 2, name: page.label, item: url },
      ],
    })
  }

  return toJson({ '@context': 'https://schema.org', '@graph': graph })
}

export function renderPage(page) {
  const url = absolute(page.path)
  const title = escape(page.title)
  const description = escape(page.description)
  const name = escape(SITE.name)
  const isNotFound = page.id === '404'
  const isProfilePage = page.id === 'home' || page.id === 'about'

  const robots = isNotFound
    ? 'noindex, follow'
    : 'index, follow, max-snippet:-1, max-image-preview:large'

  const gtmHead = isNotFound
    ? ''
    : `
    <script>window.dataLayer = window.dataLayer || [];</script>
    <script async src="https://www.googletagmanager.com/gtm.js?id=${GTM_ID}"></script>`

  const gtmBody = isNotFound
    ? ''
    : `
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`

  const preloadHero =
    page.id === 'home'
      ? `\n    <link rel="preload" as="image" href="/assets/profile.jpg" fetchpriority="high" />`
      : ''

  const ogType = isProfilePage
    ? `<meta property="og:type" content="profile" />
    <meta property="profile:first_name" content="${escape(nameParts[0])}" />
    <meta property="profile:last_name" content="${escape(nameParts.at(-1))}" />`
    : `<meta property="og:type" content="website" />`

  return `<!doctype html>
<!-- Generated from src/data/site.js by vite.config.js. Edit that file, not this one. -->
<html lang="en">
  <head>
    <meta charset="UTF-8" />${gtmHead}
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="${SITE.themeColor}" />
    <link rel="icon" type="image/x-icon" href="/favicon.ico" sizes="48x48"/>
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="author" content="${name}" />
    <meta name="application-name" content="${name}" />
    <meta name="robots" content="${robots}" />
    <link rel="canonical" href="${url}" />${preloadHero}
    <meta property="og:locale" content="en_US" />

    ${ogType}
    <meta property="og:site_name" content="${name}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${name} – ${escape(SITE.role)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="${OG_IMAGE}" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />

    <meta name="twitter:site" content="${SITE.twitter}" />
    <meta name="twitter:creator" content="${SITE.twitter}" />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="${escape(FONTS_URL)}" />

    <noscript><style>.reveal{opacity:1!important;transform:none!important}</style></noscript>
    <script type="application/ld+json">
${structuredData(page)}
    </script>
  </head>
  <body data-page="${page.id}">${gtmBody}
    <div id="root"><!--app-html--></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`
}

export function renderSitemap() {
  const urls = PAGES.filter((page) => page.id !== '404')
    .map((page) => {
      const updated = lastUpdated(page)
      const { changefreq, priority } = SITEMAP_META[page.id] ?? {
        changefreq: 'yearly',
        priority: '0.7',
      }
      return `  <url>
    <loc>${SITE.url}${page.path}</loc>${updated ? `
    <lastmod>${updated}</lastmod>` : ''}
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`
}