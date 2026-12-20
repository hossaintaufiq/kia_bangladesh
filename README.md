# Kia Bangladesh — Website Revamp

Website for **Kia Bangladesh** (distributor: Meghna Automobiles Ltd.), with vehicle pages, 360° viewers, trim specifications, lead forms and an admin panel.

## Contents

- [Features](#features)
- [Current limitations](#current-limitations)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Admin panel](#admin-panel-cms)
- [Screen sizes](#screen-sizes)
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

- **The admin password is in the code, and this repository is public.** Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` on the server.
- **One person can sign in.** Staff users can be recorded but cannot log in yet.
- **No email or SMS alerts.** New leads appear in the admin inbox only.
- **A new model gets a simple page** until its photos and videos are added to `Frontend/public/vehicles/`.

## Tech stack

- Next.js 16 (App Router, Turbopack, Cache Components)
- React 19 and TypeScript
- Tailwind CSS 4, Framer Motion, Three.js
- CMS backend: Node, Express, TypeScript, zod, Prisma and PostgreSQL

## Getting started

You need Node.js 22 or newer and PostgreSQL. Start the CMS backend first, then the website.

```bash
git clone https://github.com/hossaintaufiq/kia_bangladesh.git
cd kia_bangladesh/Backend
cp .env.example .env        # set DATABASE_URL and JWT_SECRET
npm install
npm run db:deploy && npm run db:seed
npm run dev
```

```bash
cd kia_bangladesh/Frontend   # second terminal
cp .env.example .env.local
npm install
npm run dev
```

Open <http://localhost:3000>. If sign-in or the forms return "not found" after pulling changes, restart `npm run dev` in `Frontend/` so it reloads its settings.

Without the backend the site still shows its built-in content, but forms and the admin panel do not work.

## Admin panel (CMS)

Open <http://localhost:3000/admin> and sign in (see [Backend/README.md](Backend/README.md#signing-in)). Changes appear on the website within about half a minute.

It manages vehicles and specifications, brochures, news, the home slideshow, every page's text and pictures, menus, SEO titles, showrooms, service packages, uploads, staff records and the lead inbox.

## Screen sizes

Layouts follow the Kia Web Style Guide 2.0 (`Doc/`, pages 31-34) and work from 320px wide.

| Range | Width | Page side margin |
| --- | --- | --- |
| Small (phone) | 375-767px | 31px (24px below 375px) |
| Medium (tablet) | 768-1023px | 64px |
| Large and X Large (desktop) | 1024px and up | 48px, unchanged by this table (the guide gives 58px and 80px) |

- Section headings are 26px on phones (guide page 45). Body text stays larger than the guide's 13px so it remains readable.
- On touch screens, form fields use 16px text so iPhones do not zoom in, and the `tap` class gives small text links a finger-sized hit area.
- Below 1024px the admin sidebar is a menu opened from the top bar.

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
├── Backend/                CMS: API, database and uploads
├── Doc/                    Kia brand guideline reference
├── Frontend/
│   ├── docs/               Vehicle media guide
│   ├── public/             Images, videos, fonts, 360° frames
│   ├── scripts/            Asset checker
│   └── src/
│       ├── app/            Pages
│       ├── components/     UI: admin, hero, intro, pages, sections, vehicle
│       ├── data/           Fallback content, used while the CMS is unreachable
│       └── lib/            Shared content
└── SECURITY.md
```

## Vehicle media

Replace a picture by overwriting the file with the same name under `Frontend/public/vehicles/{slug}/`. Sizes, 360° frame rules and how to add a model are in [Frontend/docs/vehicle-media.md](Frontend/docs/vehicle-media.md).

## Hosting

The website and the backend are two Node servers, plus PostgreSQL. Steps and the checklist are in [Backend/README.md](Backend/README.md#going-to-production).

Done
