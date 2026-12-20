/* Counts visits for the dashboard. */
import { createHash } from "node:crypto";
import { Router, type Request } from "express";
import { rateLimit } from "express-rate-limit";
import { env } from "../config/env.js";
import { db } from "../db/client.js";
import { parse } from "../lib/validate.js";
import { trackSchema } from "../schemas/leads.js";

const BOTS = /bot|crawl|spider|preview|headless/i;

const visitorOf = (req: Request) =>
  createHash("sha256")
    .update(`${new Date().toISOString().slice(0, 10)}|${req.ip}|${req.get("user-agent")}|${env.JWT_SECRET}`)
    .digest("base64url")
    .slice(0, 22);

const sourceOf = (referrer?: string) => {
  if (!referrer) return "Direct";
  const host = URL.parse(referrer)?.hostname ?? "";
  if (host === new URL(env.FRONTEND_URL).hostname) return null; // moving between our own pages
  if (/google|bing|yahoo|duckduckgo/.test(host)) return "Search";
  if (/facebook|instagram|youtube|linkedin|tiktok|t\.co|twitter|x\.com/.test(host)) return "Social media";
  return "Other websites";
};

export async function record(req: Request, type: "view" | "brochure", vehicle?: string | null, source?: string | null) {
  if (BOTS.test(req.get("user-agent") ?? "")) return;
  await db.event.create({ data: { type, vehicle, source, visitor: visitorOf(req) } });
}

export const track = Router();

track.use(rateLimit({ windowMs: 60 * 1000, limit: 120, message: { error: "Too many requests." } }));

track.post("/", async (req, res) => {
  const { path, referrer } = parse(trackSchema, req.body);
  if (!path.startsWith("/admin")) {
    const vehicle = /^\/vehicles\/([a-z0-9-]+)/.exec(path)?.[1] ?? null;
    await record(req, "view", vehicle, sourceOf(referrer));
  }
  res.status(204).end();
});
