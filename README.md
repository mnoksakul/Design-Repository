# VLC Design Repository

A product & service-design research repository for a logistics TMS. It stores
fragmented field findings (quotes, pain points, screenshots, recordings, voice
memos, journey maps, design ideas) and lets you reach them by keyword, facet,
office, role, process, or theme — then synthesise them into insights.

> **Status: prototype.** This is a self-contained, front-end-only app. All data
> lives in the browser (localStorage). It is single-browser / single-device and
> not shared or backed up. The bulk-import connectors (Maze, Figma, Mural,
> PowerPoint, recordings) and the source-document links are illustrative
> stand-ins, not live integrations. See "Going to production" below.

## Views
- **Synthesis board** — insight clusters with drag-to-recluster; create/delete insights.
- **Personas** — 12 roles with profiles, pains and quotes (Customer Service has Full/Part/Mixed sub-tabs).
- **User journey** — per-persona journeys with an emotion curve.
- **Service blueprint** — order-to-delivery service, read per office (35 offices).
- **Actor network** — hub-spoke map of roles, systems and shadow tools, per office.
- **Search** — keyword search + faceted filtering (persona / office / SOP / type / theme).
- **Coverage atlas** — Offices × SOP or Roles × SOP evidence matrix.

## Run locally
It's static. Either open `index.html` directly, or serve the folder:

```bash
# from this folder
python3 -m http.server 8000
# then open http://localhost:8000
```

A static server is recommended (some browsers restrict `file://` for fetched assets).

## Deploy to GitHub Pages
1. Commit this folder to a repository.
2. In **Settings → Pages**, set the source to your branch / root (or `/docs`).
3. The included `.nojekyll` file is required — one asset (`oom/_ds_bundle.js`)
   starts with an underscore, which GitHub's Jekyll would otherwise ignore.

Other one-click hosts (Netlify, Vercel, Cloudflare Pages) work too: drop the
folder in and you get a URL.

## Tech
- React 18 + Babel standalone (in-browser JSX) via CDN — no build step.
- Oom design system tokens (`colors_and_type.css`, `oom/`).
- Plain-JS data + logic (`data.js`, `sd-data.js`, `store.js`); one view per `view-*.jsx`.

## Going to production
For real, shared, daily use you'd add: a backend/database + auth (e.g. Supabase),
file storage for uploaded artefacts, and real OAuth integrations for the import
connectors. The current interface becomes the front-end; the plumbing is what's added.
