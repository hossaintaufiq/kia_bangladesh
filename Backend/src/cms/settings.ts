import { Router } from "express";
import { z } from "zod";
import { ADMIN_ACCOUNT } from "../auth/account.js";
import { db } from "../db/client.js";
import { parse } from "../lib/validate.js";
import { settingsSchema } from "../schemas/content.js";
import { text } from "../schemas/fields.js";

export const read = async <T>(key: string, fallback: T) =>
  ((await db.setting.findUnique({ where: { key } }))?.value as T | undefined) ?? fallback;

const write = async (key: string, value: object) => {
  await db.setting.upsert({ where: { key }, create: { key, value }, update: { value } });
  return value;
};

/** Website-wide text and links. */
export const settings = Router();
settings.get("/", async (_req, res) => {
  res.json({ settings: await read("site", {}) });
});
settings.patch("/", async (req, res) => {
  const changes = parse(settingsSchema.partial(), req.body);
  res.json({ settings: await write("site", { ...(await read("site", {})), ...changes }) });
});

/* The name and email shown in the panel. They do not change the sign-in. */
const profileSchema = z.object({ name: text(120), email: z.email().max(160) });

export const profile = Router();
profile.get("/", async (_req, res) => {
  res.json({ profile: await read("profile", { name: ADMIN_ACCOUNT.name, email: ADMIN_ACCOUNT.email }) });
});
profile.put("/", async (req, res) => {
  res.json({ profile: await write("profile", parse(profileSchema, req.body)) });
});
