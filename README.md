# Adam Portfolio

Personal software engineering portfolio built with Next.js, TypeScript and CSS. Hosted on a dedicated Vercel project.

## Run locally

Requirements: Node.js 22 or newer and npm.

```sh
npm install
npm run dev
npm run typecheck
npm run build
```

Open http://localhost:3000.

## Structure

- `app/page.tsx` — portfolio content and project cards
- `app/layout.tsx` — page metadata and root layout
- `app/globals.css` — responsive design, accessible focus states, reduced-motion handling
- `app/icon.svg` — site icon

No database, credentials or external APIs are required. Project cards use CSS illustrations, not screenshots.

## Roadmap

- Add detailed case studies for personal projects.
- Add a reviewed resume and professional contact links.
- Add automated tests, dependency lockfile and accessibility checks.
