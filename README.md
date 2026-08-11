# Youssef Ashry Portfolio

A dark, responsive developer portfolio built with React, Vite, TypeScript, React Router, Framer Motion, and Lucide.

## Run locally

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Update content

Personal contact details live in `src/data/personal.ts`. Skills, experience, and certificates live in `src/data/content.ts`; add or edit projects in `src/data/projects.ts`. The UI automatically consumes that data.

Put a real profile image at `public/images/profile.png`, project images in `public/images/projects/`, and the CV at `public/cv/Youssef-Ashry-CV.pdf`. Missing project images have an intentional visual fallback.

## Deploy

Deploy as a Vite project on Vercel. No server or secrets are required. Add `VITE_GITHUB_USERNAME` only if GitHub API integration is added later; see `.env.example`.
