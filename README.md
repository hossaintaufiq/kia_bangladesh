# Kia Bangladesh — Website Revamp

Website for **Kia Bangladesh** (distributor: Meghna Automobiles Ltd.), with vehicle pages, 360° viewers, trim specifications, lead forms and an admin panel.

## Contents

- [Features](#features)
- [Current limitations](#current-limitations)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Admin panel](#admin-panel)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Vehicle media](#vehicle-media)
- [Hosting](#hosting)

## Features

### Vehicles

| Category | Models |
| --- | --- |
| SUV | Seltos, Sonet, Sportage, Sorento |
| MPV | Carens, Carens Clavis |
| Sedan | Cerato |
| PBV (electric) | PV5 |

Each model has a page at `/vehicles/[slug]` with a 360° viewer, colour swatches, trim tabs, a trim comparison view and specification sections. All models use one shared template.

### Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero slideshow and model slider |
| `/vehicles` | All vehicles, with filtering and comparison |
| `/brand`, `/discover-kia` | Brand stories and heritage timeline |
| `/design`, `/innovation` | Design and technology |
| `/service` | Service, warranty and service booking |
| `/showroom` | Showroom details and contact form |
| `/test-drive` | Test drive booking |
| `/newsroom` | News |
| `/admin` | Admin panel |

`/owners` redirects to `/service`, and `/showrooms` redirects to `/showroom`.

## Current limitations

Read these before going live.

- **There is no backend.** Test drive, service, contact and brochure forms check the input but store nothing.
- **`/admin` is a preview.** It has no login, shows the content from the code and does not save changes. Anyone who knows the address can open it.

## Tech stack

- Next.js 16 (App Router, Turbopack, Cache Components)
- React 19 and TypeScript
- Tailwind CSS 4, Framer Motion, Three.js

## Getting started

You need Node.js 22 or newer.

```bash
git clone https://github.com/hossaintaufiq/kia_bangladesh.git
cd kia_bangladesh/Frontend
npm install
npm run dev
```

Open <http://localhost:3000>. No database server or Docker is needed.

## Admin panel

Run `npm run dev` and open <http://localhost:3000/admin>. There is no login.

Its screens read through `adminFetch` in `Frontend/src/data/admin.ts`. To connect a backend, replace that function with real API calls and add sign-in.

## Scripts

Run these inside `Frontend/`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type check |
| `npm run check:assets` | Checks that every vehicle media file exists |

## Project structure

```
├── Doc/                    Kia brand guideline reference
├── Frontend/
│   ├── brochures/          PDFs sent by the brochure form
│   ├── docs/               Vehicle media guide
│   ├── public/             Images, videos, fonts, 360° frames
│   ├── scripts/            Asset checker
│   └── src/
│       ├── app/            Pages and API routes
│       ├── components/     UI: admin, hero, intro, pages, sections, vehicle
│       ├── data/           Vehicle content and specifications
│       └── lib/            Shared content
└── SECURITY.md
```

## Vehicle media

Replace a picture by overwriting the file with the same name under `Frontend/public/vehicles/{slug}/`. Sizes, 360° frame rules and how to add a model are in [Frontend/docs/vehicle-media.md](Frontend/docs/vehicle-media.md).

## Hosting

`npm run build` then `npm run start`, from inside `Frontend/`, on any host that runs Next.js.
