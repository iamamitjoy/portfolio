# Amit Joy Portfolio

Personal portfolio website for Amit Paul Joy, built with React 19 and Vite 6 as a multi-page application (MPA) with build-time SSR pre-rendering and client-side hydration, deployed on Vercel.

## Architecture

- **Single source of truth (`src/data/site.js`)**: Stores site metadata, page definitions (`PAGES`), education, work experience, research, skills, hobbies, and social links.
- **HTML & sitemap generation (`scripts/render-html.js` + `vite.config.js`)**: Vite generates an HTML entry file per page from `PAGES` (including Open Graph, Twitter Card, and JSON-LD structured data) and emits `sitemap.xml` during the build.
- **SSR pre-rendering + hydration (`src/entry-server.jsx`, `prerender.js`, `src/main.jsx`)**: Each page is rendered to static HTML at build time and hydrated in the browser by `hydrateRoot`.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

### Build Output

- `dist/`: Final static output ready for deployment, containing pre-rendered HTML files for every page (including `404.html`), bundled assets, and `sitemap.xml`.
- `dist-ssr/`: Temporary SSR bundle created during `npm run build` and automatically deleted by `prerender.js` once pre-rendering completes.

## Maintaining Content

### Adding a New Page

1. Add a new page entry to `PAGE_LIST` in `src/data/site.js` (including `id`, `label`, `heading`, `title`, and `description`).
2. Create the page component in `src/pages/PageName.jsx`.
3. Register the component in `PAGE_COMPONENTS` inside `src/App.jsx`.

### Updating Skills, Education, Experience, or Social Links

Edit the corresponding exported arrays (`skills`, `education`, `work`, `research`, `hobbies`, `social`) in `src/data/site.js`. Changes automatically propagate to page content, navigation, JSON-LD schema, and the sitemap on the next build.
