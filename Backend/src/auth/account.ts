import { env } from "../config/env.js";

/*
 * The one account that can sign in to the CMS. Hardcoded for now; ADMIN_EMAIL
 * and ADMIN_PASSWORD in .env replace these values.
 *
 * This repository is public: set both in .env on any server people can reach.
 */
export const ADMIN_ACCOUNT = {
  email: env.ADMIN_EMAIL ?? "admin@kiabangladesh.com",
  password: env.ADMIN_PASSWORD ?? "KiaAdmin#2026",
  name: "Admin",
  role: "super_admin",
} as const;

export const usingDefaultPassword = !env.ADMIN_PASSWORD;
