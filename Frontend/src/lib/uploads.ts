import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";
import sharp from "sharp";

const IMAGE_MIMES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const VIDEO_MIMES = new Set(["video/mp4", "video/webm"]);

export function getUploadsDir(): string {
  return process.env.UPLOADS_DIR || path.join(process.cwd(), "uploads");
}

function sanitizeFolder(folder: string): string {
  return folder
    .toLowerCase()
    .replace(/[^a-z0-9/_-]/g, "")
    .replace(/\.\./g, "")
    .replace(/^\/+|\/+$/g, "") || "general";
}

export async function saveUploadedFile(
  file: File,
  folderInput = "general",
): Promise<{ url: string; filename: string; bytes: number; mime: string }> {
  const folder = sanitizeFolder(folderInput);
  const root = getUploadsDir();
  const targetDir = path.join(/*turbopackIgnore: true*/ root, folder);
  await mkdir(targetDir, { recursive: true });

  const buffer = Buffer.from(await file.arrayBuffer());
  const id = `${Date.now()}-${randomBytes(4).toString("hex")}`;

  if (IMAGE_MIMES.has(file.type)) {
    const webpBuffer = await sharp(buffer)
      .rotate()
      .resize({ width: 1920, withoutEnlargement: true })
      .webp({ quality: 84 })
      .toBuffer();

    const filename = `${id}.webp`;
    await writeFile(path.join(targetDir, filename), webpBuffer);
    return {
      url: `/api/uploads/${folder}/${filename}`,
      filename,
      bytes: webpBuffer.length,
      mime: "image/webp",
    };
  }

  if (VIDEO_MIMES.has(file.type)) {
    const ext = file.type === "video/webm" ? "webm" : "mp4";
    const filename = `${id}.${ext}`;
    await writeFile(path.join(targetDir, filename), buffer);
    return {
      url: `/api/uploads/${folder}/${filename}`,
      filename,
      bytes: buffer.length,
      mime: file.type,
    };
  }

  throw new Error(
    "Unsupported file type. Upload JPEG, PNG, WebP, AVIF images or MP4/WebM videos.",
  );
}
