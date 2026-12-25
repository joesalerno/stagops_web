# STAGOPS

React/Vite clone of the STAGOPS website with TinaCMS-managed content.

## Local Development

Install dependencies, then start the public site and Tina admin together:

```bash
npm install
npm run dev
```

The public site runs at `http://localhost:5173` unless that port is already in use. Open Tina admin at `/admin/index.html` on the same host.

## Editing Content

Open `http://localhost:5173/admin/index.html` while `npm run dev` is running. The editable collections are:

- **Pages**: copy, page theme, homepage carousel images, video URL, and video poster in `content/pages/`
- **Upcoming Events**: dates, locations, warnorders, event detail copy, and images in `content/events/`
- **Event Types**: descriptions and images in `content/event-types/`
- **Past Events**: archive copy, galleries, and resources in `content/past-events/`
- **Lore Entries**: sections, images, publication state, and lore copy in `content/lore/`
- **Site Settings**: logo, navigation, social links, and copyright in `content/site.json`

The homepage event schedule is part of the homepage rich-text body. This is intentional: its bold and italic formatting, including `OP Radiant Dawn`, is edited in one place with Tina and rendered with `TinaMarkdown`.

## Production Build

Generate Tina’s admin/client files and build the public site:

```bash
npm run build
```

The Tina schema lives in `tina/config.js`. Generated files are placed in `tina/__generated__/` and `public/admin/`; they should not be edited by hand.

## Deployment & Handoff

Copy `.env.example` to configure optional environment variables in Vercel:

- `VITE_CONTACT_FORM_URL` — JSON POST endpoint (e.g., Formspree) for `/contact`. Falls back to `mailto:info@stagops.com` when unset.
- `VITE_SIGNUP_FORM_URL` — JSON POST endpoint for the footer newsletter signup. Shows a fallback notice when unset.
- `VITE_TINA_API_URL`, `VITE_TINA_TOKEN`, `NEXT_PUBLIC_TINA_CLIENT_ID`, `TINA_TOKEN`, `TINA_BRANCH` — only needed if enabling live editing via TinaCMS Cloud at `/admin`.

Core site images (`/media/site/`) and all 58 `/media` patch thumbnails (`/media/patches/`) are stored locally. To mirror the remaining ~1,800 past-event gallery photos before cancelling Squarespace, run:

```bash
node scripts/mirror-gallery-media.mjs --dry-run
node scripts/mirror-gallery-media.mjs
```

`public/sitemap.xml` and `public/robots.txt` are included for search indexing after domain cutover.

## Content Conventions

Images uploaded through Tina are stored under `public/media/`. Route slugs come from document filenames, so rename a document only when the corresponding URL should change.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
