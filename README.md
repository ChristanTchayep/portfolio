# Portfolio — Christan Tchayep

Personal portfolio: industrial computing, cybersecurity and IoT projects, education and competitions.

Built with Next.js (App Router), React and Material UI. Light and dark themes.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Where things are

| What | Where |
|---|---|
| Page sections (Hero, About, Experience, Projects…) | `src/components/` |
| Shared UI (section, badges, image carousel) | `src/components/ui.tsx` |
| Colours, fonts, light / dark tokens | `src/app/globals.css` |
| Contact links (e-mail, phone, LinkedIn, GitHub) | `src/components/contact-details.ts` |
| Images, one folder per project or event | `public/images/` |

## Adding a project

1. Put its images in `public/images/projects/<project>/` (JPG for photos, about 1 920 px wide at most).
2. Add an entry to the `projects` list in `src/components/projects.tsx`.

Images are shown through `next/image`, which resizes them and serves AVIF / WebP automatically.
