# Kia Bangladesh — Website Revamp

Website for **Kia Bangladesh** (distributor: Meghna Automobiles Ltd.), with vehicle pages, 360° viewers, trim specifications, lead forms and an admin panel.

## Contents

- [Features](#features)
- [Current limitations](#current-limitations)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Database and admin panel](#database-and-admin-panel)
- [Environment variables](#environment-variables)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Vehicle media](#vehicle-media)
- [Deployment](#deployment)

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
| `/admin` | Admin panel (needs a database) |

`/owners` redirects to `/service`, and `/showrooms` redirects to `/showroom`.

## Current limitations

Read these before going live.

- **Most admin edits do not show on the public site yet.** Only the vehicle detail pages (`/vehicles/[slug]`) read from the database. The home page, vehicle list, newsroom, showroom, service and brand pages use the content in the code.
- **Without `DATABASE_URL`, lead forms save nothing.** They still show a reference code to the visitor.
- **There is a default admin password in the code.** Always set your own `ADMIN_PASSWORD` and `POSTGRES_PASSWORD` before seeding or deploying.
- **The database features have not been tested** in this repository. The type check, lint, asset check and build do not exercise them.

## Tech stack

- Next.js 16 (App Router, Turbopack, Cache Components)
- React 19 and TypeScript
- Tailwind CSS 4, Framer Motion, Three.js
- PostgreSQL 16 with Drizzle ORM
- Docker Compose and Caddy for hosting

## Getting started

You need Node.js 22 or newer.

```bash
git clone https://github.com/hossaintaufiq/kia_bangladesh.git
cd kia_bangladesh/Frontend
npm install
npm run dev
```

Open <http://localhost:3000>. The public site works without a database.

## Database and admin panel

1. Start a PostgreSQL server and create a database.
2. Create `Frontend/.env.local`:

   ```ini
   DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/kia_bangladesh
   ADMIN_EMAIL=you@example.com
   ADMIN_PASSWORD=use-a-long-random-password
   ```

3. Create the tables and load the starting content:

   ```bash
   cd Frontend
   npm run db:push
   npm run db:seed
   ```

4. Run `npm run dev` and sign in at <http://localhost:3000/admin>.

Seeding creates the admin account only if that email does not exist yet. Changing `ADMIN_PASSWORD` later does not change an existing account's password.

Admin roles are Super Admin, Marketing Editor, Sales Desk and Service Advisor.

## Environment variables

For local work, put these in `Frontend/.env.local`. For Docker, copy `.env.example` to `.env` in the repository root.

| Variable | Used for |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection. Built automatically inside Docker Compose. |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | First Super Admin account, created by `db:seed` |
| `UPLOADS_DIR` | Where admin uploads are stored. Defaults to `Frontend/uploads`. |
| `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` | Docker database settings |
| `DOMAIN` | Domain Caddy serves and gets HTTPS certificates for |

Never commit `.env` or `.env.local`.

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
| `npm run db:push` | Apply the schema to the database |
| `npm run db:seed` | Load starting content and the admin account |
| `npm run db:studio` | Browse the database |
| `npm run db:generate`, `npm run db:migrate` | Create and run migrations |

## Project structure

```
├── Doc/                    Kia brand guideline reference
├── Frontend/
│   ├── docs/               Vehicle media guide
│   ├── public/             Images, videos, fonts, 360° frames
│   ├── scripts/            Asset checker
│   └── src/
│       ├── app/            Pages and API routes
│       ├── components/     UI: admin, hero, intro, pages, sections, vehicle
│       ├── data/           Vehicle content and specifications
│       ├── db/             Schema, connection and seed
│       └── lib/            Auth, uploads, database reads, shared content
├── scripts/backup-db.sh    Nightly database backup
├── Caddyfile
├── docker-compose.yml
├── SECURITY.md
└── VPS-DEPLOY.md
```

## Vehicle media

Replace a picture by overwriting the file with the same name under `Frontend/public/vehicles/{slug}/`. Sizes, 360° frame rules and how to add a model are in [Frontend/docs/vehicle-media.md](Frontend/docs/vehicle-media.md).

## Deployment

The stack runs on one VPS with Docker Compose: Next.js, PostgreSQL and Caddy with automatic HTTPS.

```bash
cp .env.example .env     # then set DOMAIN and strong passwords
docker compose up -d --build
docker compose exec web npm run db:push
docker compose exec web npm run db:seed
```

Full steps, updates and backups are in [VPS-DEPLOY.md](VPS-DEPLOY.md).
