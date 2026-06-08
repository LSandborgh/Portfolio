# Lukas Sandborgh — Frontend Developer Portfolio

Personal portfolio site. Next.js 16 (App Router) + TypeScript + Tailwind CSS v4, built as a fully static export and deployed to Vercel.

## Stack

- **Framework:** Next.js 16 (App Router, `output: 'export'`)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Hosting:** Vercel

## Development

```bash
npm install       # Install dependencies
npm run dev       # Dev server at http://localhost:3000
npm run build     # Static export to out/
npm run lint      # ESLint
```

## Project Structure

```
portfolio-site/
├── app/
│   ├── layout.tsx           # Root layout + Navbar
│   ├── page.tsx             # Home
│   ├── components/          # Shared UI components
│   ├── contact/page.tsx     # Contact
│   └── projects/
│       ├── page.tsx         # Projects index
│       └── [slug]/page.tsx  # Project detail (statically generated)
├── lib/
│   └── projects.ts          # All project data
└── public/                  # Static assets (images, CV, icons)
```

## Adding a project

All project data lives in `lib/projects.ts` as a typed array. To add or edit a project, edit that file and rebuild. Drop screenshots into `public/images/projects/<slug>/` and reference them as `/images/projects/<slug>/<file>` in the `images` array.

## Deployment

Pushing to `main` triggers a Vercel build. The static output (`out/`) is served from the Vercel edge.
