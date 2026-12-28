# Youssef Ashry — Portfolio

A responsive React + TypeScript portfolio, built with Vite, React Router, Framer Motion and Lucide.

## Local development

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Content

- Personal identity and contacts: `src/data/personal.ts`
- Skills, training and credentials: `src/data/content.ts`
- Project case studies and gallery metadata: `src/data/projects.ts`
- Profile photo and actual project imagery: `public/images/`
- Original certificate previews: `public/images/certificates/`
- Downloadable CV: `public/cv/Youssef-Ashry-CV.pdf`

The featured projects are presented first, with the existing project case studies retained in the additional projects section. Adding projects or certificates requires data and asset changes only.

The contact form opens a prefilled email in the visitor's email app. It does not send directly or require a server.

## Deployment

Deploy as a Vite project on Vercel. The included rewrite handles direct project case-study URLs. No server credentials or API keys are required.

## V3 enhancements

- Persistent light/dark color mode, matching YA favicon branding, keyboard-accessible navigation and scroll progress.
- Cursor-following card highlights, hover lift, reduced-motion support, and responsive layouts.
- Optimized WebP project images (original screenshots retained) and a dedicated social share image.
- Eight generated project-specific HTML metadata pages, with matching Vercel rewrites.
- Selected Prisma relationships for BASIRA and Zyvero, as well as engineering flow diagrams for four featured projects.
- Optional direct contact via `api/contact.js`. By default the form opens a local email draft, so no delivery is claimed. To activate direct delivery, configure a Resend verified sender, set server-only RESEND_API_KEY, CONTACT_FROM, CONTACT_TO, CONTACT_ORIGIN, and build with VITE_CONTACT_ENABLED=true. Configure an edge rate limit for production; the endpoint includes basic validation, an origin check, a honeypot and a best-effort per-instance limit, not a distributed abuse solution.
- Optional Vercel Web Analytics: turn on Web Analytics for the Vercel project and set VITE_ANALYTICS_ENABLED=true to include the script. Off by default.
- The production build requires Node with native TypeScript stripping (Node 22.18+ or 24+).

## Final polish

- One-time staggered hero reveal, gentle gradient entrance, accessible count-up statistics, pointer-based project-card tilt, timeline reveals and short project-page/theme transitions.
- All motion respects reduced-motion preferences; desktop tilt is mouse-only.
- Locally hosted technology icon illustrations from Material Icon Theme (MIT); attribution in `public/images/technologies/README.txt`. Database technologies without a local branded asset retain generic database symbols.
