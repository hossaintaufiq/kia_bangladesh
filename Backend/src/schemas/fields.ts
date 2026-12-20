/* Field rules shared by the content schemas. */
import { z } from "zod";

export const text = (max = 200) => z.string().trim().min(1).max(max);
export const optionalText = (max = 200) => z.string().trim().max(max);

export const slug = z
  .string()
  .trim()
  .max(80)
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "use lowercase letters, numbers and hyphens");

/* Links and files: a page on this site or a web, mail or phone address. Never "javascript:". */
const SAFE_LINK = /^(\/(?!\/)|#|https:\/\/|http:\/\/|mailto:|tel:)/i;
export const link = z.string().trim().max(500).regex(SAFE_LINK, "use a path like /service or a full https:// address");

/** A picture or video: a path on the site or a secure address. */
export const media = z
  .string()
  .trim()
  .max(500)
  .regex(/^(\/(?!\/)|https:\/\/)/i, "use a path like /uploads/photo.webp or an https:// address");

/** A list of lines; blank lines are dropped. */
export const lines = z
  .array(z.string().max(1000))
  .max(100)
  .transform((list) => list.map((line) => line.trim()).filter(Boolean));
