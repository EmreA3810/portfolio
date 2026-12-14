# Emre Akdağ: Portfolio

Personal portfolio of Emre Akdağ, Computer Engineering student at Abdullah Gül University.

The site has an interactive terminal-style profile (Backend / Mobile / Game Dev), an interests section, stacked project cards with detail views, and a contact form that opens your mail app.

## Tech

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- Framer Motion for scroll and entrance animations
- Lucide icons

## Getting started

Requires Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build into dist/
npm run preview  # serve the production build
npm run lint     # type-check with tsc
npm test         # unit tests (node:test)
```

## Editing content

| What | Where |
| --- | --- |
| Email, social links, résumé link | `src/config/site.ts` |
| Projects | `src/components/ProjectsSection.tsx` (images go in `public/projects/`) |
| Terminal profile text | `src/utils/codeProfile.ts` |
| About text | `src/components/AboutSection.tsx` |
| Interests | `src/components/ServicesSection.tsx` |

## Deploying

The output of `npm run build` is a static site in `dist/` and can be hosted on Vercel, Netlify, GitHub Pages or Cloudflare Pages. After deploying, set the full URL in the `og:image` tag in `index.html` so link previews show the image.
