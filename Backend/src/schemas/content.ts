import { z } from "zod";
import { PublishStatus } from "../generated/prisma/enums.js";
import { lines, link, media, optionalText, slug, text } from "./fields.js";

export const newsSchema = z.object({
  slug,
  title: text(200),
  dateLabel: text(60),
  category: z.enum(["Bangladesh", "Safety & Tech", "Ownership Guides", "Global"]),
  image: media,
  excerpt: text(600),
  body: lines.refine((l) => l.length > 0, "add at least one paragraph"),
  featured: z.boolean(),
  status: z.enum(PublishStatus),
  sortOrder: z.number().int().min(0).max(10000),
});

export const heroSlideSchema = z.object({
  title: text(120),
  text: optionalText(300),
  cta: text(60),
  href: link,
  image: media,
  video: media.nullable(),
  sortOrder: z.number().int().min(0).max(10000),
  active: z.boolean(),
});

export const showroomSchema = z.object({
  city: text(60),
  label: text(120),
  name: text(200),
  type: text(80),
  address: text(400),
  shortAddress: text(300),
  phones: lines,
  email: z.union([z.literal(""), z.email().max(160)]),
  mapUrl: link,
  embedUrl: z.union([z.literal(""), z.string().max(600).startsWith("https://www.google.com/maps", "use a Google Maps embed address")]),
  openingHours: optionalText(120).nullable(),
  corporateContact: optionalText(120).nullable(),
  isPrimary: z.boolean(),
  sortOrder: z.number().int().min(0).max(10000),
});

export const servicePackageSchema = z.object({
  slug,
  name: text(120),
  tag: optionalText(120),
  summary: text(600),
  items: lines,
  status: z.enum(PublishStatus),
  sortOrder: z.number().int().min(0).max(10000),
});

export const settingsSchema = z.object({
  brand: text(120),
  distributor: text(120),
  parentGroup: text(120),
  warrantyHeadline: text(200),
  warrantyPrivateTerm: text(400),
  warrantyCommercialTerm: text(400),
  specsDisclaimer: optionalText(1000),
  facebookUrl: link,
  instagramUrl: link,
  youtubeUrl: link,
  linkedinUrl: link,
});
