/* Uploaded files. `media` is public at /uploads; brochures are sent only on request. */
import { mkdirSync } from "node:fs";
import { rm } from "node:fs/promises";
import path from "node:path";
import multer from "multer";
import { env } from "../config/env.js";

const root = path.resolve(env.UPLOAD_DIR);

export const MEDIA_DIR = path.join(root, "media");
export const BROCHURE_DIR = path.join(root, "brochures");
for (const dir of [MEDIA_DIR, BROCHURE_DIR]) mkdirSync(dir, { recursive: true });

export const brochurePath = (slug: string) => path.join(BROCHURE_DIR, `${slug}.pdf`);
export const removeFile = (file: string) => rm(file, { force: true });

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: env.MAX_UPLOAD_MB * 1024 * 1024, files: 1 },
}).single("file");
