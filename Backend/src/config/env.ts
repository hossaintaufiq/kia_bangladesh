import { existsSync } from "node:fs";
import { z } from "zod";

if (existsSync(".env")) process.loadEnvFile(".env");

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  FRONTEND_URL: z.url().default("http://localhost:3000"),
  BACKEND_URL: z.url().default("http://localhost:4000"),
  JWT_SECRET: z.string().min(32, "must be at least 32 characters"),
  ADMIN_EMAIL: z.email().optional(),
  ADMIN_PASSWORD: z.string().min(8).optional(),
  UPLOAD_DIR: z.string().default("uploads"),
  MAX_UPLOAD_MB: z.coerce.number().int().min(1).max(200).default(60),
  TRUST_PROXY: z.string().default("loopback"),
  DATABASE_URL: z.string().startsWith("postgres", "must be a postgresql:// address"),
});

// A line left empty in .env (ADMIN_EMAIL=) means "not set".
const parsed = schema.safeParse(Object.fromEntries(Object.entries(process.env).filter(([, value]) => value !== "")));
if (!parsed.success) {
  console.error(`Invalid environment:\n${z.prettifyError(parsed.error)}`);
  process.exit(1);
}

export const env = parsed.data;
export const isProduction = env.NODE_ENV === "production";
