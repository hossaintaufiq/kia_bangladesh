# Kia Bangladesh — CMS backend

Node, Express and TypeScript. Input is validated with zod.

```bash
cd Backend
cp .env.example .env
npm install
npm run dev
```

Check it is running: <http://localhost:4000/api/health>

## Database (PostgreSQL + Prisma)

1. Create an empty database, then set `DATABASE_URL` in `.env`.
2. `npm run db:deploy` creates the tables.
3. `npm run db:seed` copies the website's current content in. It only fills empty
   tables, so it is safe to run again.

After changing `prisma/schema.prisma`, run `npm run db:migrate`.
`npm run content:export` refreshes `prisma/seed-data.json` from the website's
built-in content.

## Signing in

The CMS has one hardcoded account, in `src/auth/account.ts`:
`admin@kiabangladesh.com` / `KiaAdmin#2026`. Set `ADMIN_EMAIL` and
`ADMIN_PASSWORD` in `.env` to replace it — do this on any public server, because
this repository is public. `JWT_SECRET` is required.

Staff users added in the panel are stored for later; they cannot sign in yet.
