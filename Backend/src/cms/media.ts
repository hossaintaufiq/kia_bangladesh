import { randomBytes } from "node:crypto";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { Router } from "express";
import sharp from "sharp";
import { db } from "../db/client.js";
import { HttpError, notFound } from "../lib/errors.js";
import { MEDIA_DIR, removeFile, upload } from "../lib/storage.js";
import { idParam, parse } from "../lib/validate.js";

/* The type is read from the file itself, never from its name. */
async function prepare(buffer: Buffer) {
  if (buffer.subarray(4, 8).toString("latin1") === "ftyp") return { buffer, ext: "mp4", mimeType: "video/mp4" };
  if (buffer.subarray(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3]))) return { buffer, ext: "webm", mimeType: "video/webm" };
  try {
    const image = sharp(buffer);
    const { format } = await image.metadata();
    if (!["jpeg", "png", "webp", "avif", "gif", "heif", "tiff"].includes(format ?? "")) throw new Error("not a photo");
    const webp = await image.rotate().resize({ width: 2560, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
    return { buffer: webp, ext: "webp", mimeType: "image/webp" };
  } catch {
    throw new HttpError(400, "Upload a JPG, PNG or WebP picture, or an MP4 or WebM video.");
  }
}

export const media = Router();

media.get("/", async (_req, res) => {
  res.json({ assets: await db.mediaAsset.findMany({ orderBy: { createdAt: "desc" } }) });
});

media.post("/", upload, async (req, res) => {
  if (!req.file) throw new HttpError(400, "Choose a file to upload.");
  const file = await prepare(req.file.buffer);
  const name = `${Date.now().toString(36)}-${randomBytes(6).toString("hex")}.${file.ext}`;
  await writeFile(path.join(MEDIA_DIR, name), file.buffer);
  const asset = await db.mediaAsset.create({
    data: {
      url: `/uploads/${name}`,
      originalName: req.file.originalname.slice(0, 200),
      mimeType: file.mimeType,
      size: file.buffer.length,
    },
  });
  res.status(201).json({ asset, url: asset.url });
});

media.delete("/:id", async (req, res) => {
  const { id } = parse(idParam, req.params);
  const asset = await db.mediaAsset.findUnique({ where: { id } });
  if (!asset) throw notFound("File");
  await db.mediaAsset.delete({ where: { id } });
  await removeFile(path.join(MEDIA_DIR, path.basename(asset.url)));
  res.json({ ok: true });
});
