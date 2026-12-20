import { writeFile } from "node:fs/promises";
import { Router } from "express";
import { z } from "zod";
import { db } from "../db/client.js";
import { HttpError, notFound } from "../lib/errors.js";
import { brochurePath, removeFile, upload } from "../lib/storage.js";
import { parse } from "../lib/validate.js";
import { slug } from "../schemas/fields.js";

const params = z.object({ slug });

export const brochures = Router();

/** Every vehicle, with its PDF when there is one. */
brochures.get("/", async (_req, res) => {
  const [vehicles, files] = await Promise.all([
    db.vehicle.findMany({ select: { slug: true, name: true }, orderBy: { displayOrder: "asc" } }),
    db.brochure.findMany(),
  ]);
  res.json({ brochures: vehicles.map((v) => ({ ...v, file: files.find((f) => f.vehicleSlug === v.slug) ?? null })) });
});

brochures.get("/:slug/file", async (req, res) => {
  const { slug } = parse(params, req.params);
  if (!(await db.brochure.findUnique({ where: { vehicleSlug: slug } }))) throw notFound("Brochure");
  res.download(brochurePath(slug), `kia-${slug}-brochure.pdf`);
});

brochures.put("/:slug", upload, async (req, res) => {
  const { slug } = parse(params, req.params);
  if (!(await db.vehicle.findUnique({ where: { slug } }))) throw notFound("Vehicle");
  if (req.file?.buffer.subarray(0, 5).toString("latin1") !== "%PDF-") throw new HttpError(400, "Choose a PDF file.");
  await writeFile(brochurePath(slug), req.file.buffer);
  const data = { originalName: req.file.originalname.slice(0, 200), size: req.file.size };
  res.json({
    brochure: await db.brochure.upsert({ where: { vehicleSlug: slug }, create: { vehicleSlug: slug, ...data }, update: data }),
  });
});

brochures.delete("/:slug", async (req, res) => {
  const { slug } = parse(params, req.params);
  await db.brochure.delete({ where: { vehicleSlug: slug } });
  await removeFile(brochurePath(slug));
  res.json({ ok: true });
});
