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
