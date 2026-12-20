# Kia Bangladesh — CMS backend

Node, Express, TypeScript, PostgreSQL (Prisma) and zod. It serves the admin
panel at `/admin` on the website, the published content the website shows, and
the website's forms.

## Run it on your computer

You need Node.js 22 or newer and PostgreSQL.

```bash
createdb kia_bd            # or create the database in pgAdmin
cd Backend
cp .env.example .env       # set DATABASE_URL and JWT_SECRET
npm install
npm run db:deploy          # creates the tables
npm run db:seed            # copies the starting content in (only into empty tables)
npm run dev                # http://localhost:4000/api/health
```

Then, in a second terminal:

```bash
cd Frontend
cp .env.example .env.local
npm install
npm run dev                # http://localhost:3000/admin
```

## Signing in

One hardcoded account, in `src/auth/account.ts`:
`admin@kiabangladesh.com` / `KiaAdmin#2026`. **This repository is public, so set
`ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` on any server people can reach.**

Staff users added in the panel are stored for later; they cannot sign in yet.

## Settings (`.env`)

| Name | Meaning |
| --- | --- |
| `NODE_ENV` | `production` on the server |
| `PORT` | Port of this API (4000) |
| `FRONTEND_URL` | Address of the website |
| `BACKEND_URL` | Public address of this API |
| `DATABASE_URL` | PostgreSQL connection |
| `JWT_SECRET` | Long random value that signs the session cookie |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Replace the built-in account |
| `UPLOAD_DIR`, `MAX_UPLOAD_MB` | Uploaded files and their largest size |
| `TRUST_PROXY` | Machines allowed to report the visitor's address |

The website needs `BACKEND_URL` in `Frontend/.env.local`. It is read when the
website is built, so rebuild after changing it.

## Going to production

1. Set every value above; use a new `JWT_SECRET` and your own password.
2. Backend: `npm ci && npm run db:deploy && npm run build`, then `npm start`
   under a process manager (pm2 or systemd). Run `npm run db:seed` once.
3. Website: `npm ci && npm run build && npm start` in `Frontend/`.
4. Put both behind a reverse proxy with **HTTPS** that accepts uploads of 65 MB
   (nginx: `client_max_body_size 65m;`) (the session cookie is only
   sent over HTTPS in production). Have it overwrite the visitor's address, so
   the rate limits cannot be dodged. In nginx:
   `proxy_set_header X-Forwarded-For $remote_addr;`
5. Keep port 4000 private; only the website needs to reach it.
6. **Back up the database and the `uploads/` folder together**, on a schedule.

This needs a server with a disk that persists. On a host without one (such as
Vercel), run the backend elsewhere.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` / `build` / `start` | Develop, compile, run |
| `npm run typecheck` | Check types |
| `npm run db:migrate` | New migration after editing `prisma/schema.prisma` |
| `npm run db:deploy` | Apply migrations |
| `npm run db:seed` | Fill empty tables with the starting content |

## API

| Address | Purpose |
| --- | --- |
| `GET /api/health` | Server and database are up |
| `/api/admin/auth/*` | Sign in, sign out, who am I |
| `/api/admin/{vehicles,news,hero-slides,showrooms,service-packages}` | Content |
| `/api/admin/{collections,settings,profile}` | Page lists and website text |
| `/api/admin/{media,brochures}` | Files |
| `/api/admin/{leads,users,overview}` | Inbox, staff, dashboard |
| `GET /api/public/site` | Published content for the website |
| `POST /api/public/forms/{test-drive,service,contact,brochure}` | Website forms |
| `POST /api/public/track` | Visit counter |

Everything under `/api/admin` except sign-in needs a session.

## Layout

```
src/
  config/   settings        auth/     sign-in
  cms/      admin routes    public/   what the website calls
  schemas/  zod rules       lib/      shared helpers
prisma/     schema, migrations, starting content
```

`npm audit` reports a warning inside the Prisma command-line tool (the `effect`
package). That tool runs migrations and does not handle web requests.
