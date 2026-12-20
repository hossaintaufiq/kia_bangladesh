/* A vehicle page. The shape matches Frontend/src/data/vehicles/types.ts. */
import { z } from "zod";
import { PublishStatus } from "../generated/prisma/enums.js";
import { lines, media, optionalText, slug, text } from "./fields.js";

const t = optionalText(1500);
const captioned = z.object({ title: t, text: t, alt: t });
const clip = z.object({ title: t, text: t, label: t });
const titlePair = z.tuple([t, t]);
const swatch = z.object({ name: text(80), swatch: z.string().regex(/^#[0-9a-fA-F]{6}$/, "use a colour like #05141f") });

export const contentSchema = z.object({
  intro: z.object({ title: titlePair, body: lines }),
  design: z.object({ filmLabel: t, title: titlePair, text: t, details: z.array(captioned).max(4) }),
  colours: z.object({
    title: t,
    frames: z.number().int().min(1).max(120),
    zoom: z.number().min(0.5).max(3),
    items: z.array(swatch.extend({ key: slug })).max(20),
  }),
  spotlight: z.object({ title: t, text: t, alt: t, details: z.array(z.object({ label: t, alt: t })).max(2) }),
  interior: z.object({ title: t, text: t, cabinAlt: t, clips: z.tuple([clip, clip]), features: z.array(captioned).max(4) }),
  safety: z.object({ title: t, items: z.array(captioned).max(4), clip }),
  experience: z.object({ label: t, title: t, items: z.array(z.object({ title: t, text: t })).max(8) }),
  closing: z.object({ title: t, alt: t }),
});

const trimSchema = z.object({
  name: text(80),
  priceBdt: optionalText(40).nullable(),
  summaryLength: optionalText(40),
  summaryWidth: optionalText(40),
  summaryHeight: optionalText(40),
  specs: z.object({
    highlights: lines,
    exteriorColors: z.array(swatch).max(30),
    interiorColors: z.array(swatch).max(30),
    dimensions: z.array(z.object({ label: text(80), value: text(80), note: optionalText(200).optional() })).max(40),
    powertrain: lines,
    exterior: lines,
    interior: lines,
    safety: lines,
    convenience: lines,
    infotainment: lines,
  }),
});

const category = z.enum(["SUV", "MPV", "Sedan", "PBV"]);

export const newVehicleSchema = z.object({ name: text(60), slug, category, tagline: text(200) });

const overrides = z.object({ hero: media, closing: media, cabin: media, spotlight: media, nav: media }).partial();

export const vehicleSchema = z
  .object({
    name: text(60),
    category,
    status: z.enum(PublishStatus),
    displayOrder: z.number().int().min(0).max(1000),
    hasVideos: z.boolean(),
    showPrice: z.boolean(),
    startingPriceBdt: optionalText(40).nullable(),
    tagline: text(200),
    metaDescription: optionalText(400),
    heroAlt: optionalText(300),
    specsDisclaimer: optionalText(1000).nullable(),
    content: contentSchema,
    mediaOverrides: overrides,
    trims: z.array(trimSchema).min(1, "keep at least one trim").max(20),
  })
  .partial();

const emptyCaption = { title: "", text: "", alt: "" };
const emptyClip = { title: "", text: "", label: "" };

/** What a newly added vehicle starts with, ready to be filled in. */
export const blankContent = (name: string): z.infer<typeof contentSchema> => ({
  intro: { title: [name, ""], body: [] },
  design: { filmLabel: "", title: ["", ""], text: "", details: [emptyCaption, emptyCaption, emptyCaption, emptyCaption] },
  colours: { title: "Choose your colour", frames: 1, zoom: 1, items: [{ key: "white", name: "White", swatch: "#eceeef" }] },
  spotlight: { title: "", text: "", alt: "", details: [] },
  interior: { title: "", text: "", cabinAlt: "", clips: [emptyClip, emptyClip], features: [] },
  safety: { title: "", items: [], clip: emptyClip },
  experience: { label: "", title: "", items: [] },
  closing: { title: name, alt: "" },
});

export const blankTrim = {
  name: "Standard",
  summaryLength: "—",
  summaryWidth: "—",
  summaryHeight: "—",
  specs: {
    highlights: [],
    exteriorColors: [],
    interiorColors: [],
    dimensions: [],
    powertrain: [],
    exterior: [],
    interior: [],
    safety: [],
    convenience: [],
    infotainment: [],
  },
};
