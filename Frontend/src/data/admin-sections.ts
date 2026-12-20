import { VEHICLES } from "@/data/vehicles";
import { BROCHURES } from "@/data/vehicles/brochures";
import { FOOTER_GROUPS, NAV, SOCIAL } from "@/lib/content";
import { BRAND_STORIES, MOVEMENT_CARDS, OUR_BRAND_STORIES } from "@/data/site/brand";
import { TIME_SLOTS } from "@/data/site/booking";
import { PILLARS as DESIGN_PAGE_PILLARS, SIGNATURES } from "@/data/site/design";
import { DESIGN_PILLARS, HERITAGE, INNOVATION_PILLARS } from "@/data/site/discover";
import { CARDS as HOME_BRAND } from "@/data/site/home-brand";
import { CARDS as HOME_CTA } from "@/data/site/home-cta";
import { TILES } from "@/data/site/home-design";
import { ITEMS as HOME_INNOVATION } from "@/data/site/home-innovation";
import { PILLARS as INNOVATION_PAGE_PILLARS } from "@/data/site/innovation";
import { PAGE_SEO } from "@/data/site/seo";
import { CARE_PILLARS, GENUINE_CARDS } from "@/data/site/service";

/* Admin screens built from the same content files the website reads. */

export type Item = Record<string, unknown>;
export type Collection = { name: string; items: Item[] };
export type Section = { id: string; label: string; intro: string; collections: Collection[] };

const list = (name: string, items: readonly object[]): Collection => ({ name, items: items as Item[] });

const sections: Section[] = [
  {
    id: "brochures",
    label: "Brochures",
    intro: "The PDF visitors receive for each model.",
    collections: [
      list(
        "Model brochures",
        VEHICLES.map((v) => ({
          title: `Kia ${v.name}`,
          file: BROCHURES.includes(v.slug) ? `${v.slug}.pdf` : "",
        })),
      ),
    ],
  },
  {
    id: "home",
    label: "Home Page",
    intro: "Sections below the home page slideshow. The slideshow is under Site Content & Settings.",
    collections: [
      list("Design tiles", TILES),
      list("Brand cards", HOME_BRAND),
      list("Innovation highlights", HOME_INNOVATION),
      list("Call-to-action cards", HOME_CTA),
    ],
  },
  {
    id: "brand",
    label: "Brand Page",
    intro: "Brand stories and movement cards.",
    collections: [
      list("Our brand", Object.values(OUR_BRAND_STORIES)),
      list("Our movement", MOVEMENT_CARDS),
      list("Brand stories", BRAND_STORIES),
    ],
  },
  {
    id: "discover",
    label: "Discover Kia",
    intro: "Heritage timeline, design and innovation highlights.",
    collections: [
      list("Heritage timeline", HERITAGE),
      list("Design pillars", DESIGN_PILLARS),
      list("Innovation pillars", INNOVATION_PILLARS),
    ],
  },
  {
    id: "design",
    label: "Design Page",
    intro: "Design philosophy and signature details.",
    collections: [list("Design pillars", DESIGN_PAGE_PILLARS), list("Signature details", SIGNATURES)],
  },
  {
    id: "innovation",
    label: "Innovation Page",
    intro: "Technology sections.",
    collections: [list("Technology pillars", INNOVATION_PAGE_PILLARS)],
  },
  {
    id: "service",
    label: "Service Page",
    intro: "Service promises and genuine care cards. Packages are under Site Content & Settings.",
    collections: [list("Promise to care", CARE_PILLARS), list("Genuine care", GENUINE_CARDS)],
  },
  {
    id: "navigation",
    label: "Menus & Footer",
    intro: "Header menu, footer columns and social links.",
    collections: [list("Header menu", NAV), list("Footer columns", FOOTER_GROUPS), list("Social links", SOCIAL)],
  },
  {
    id: "booking",
    label: "Booking Options",
    intro: "Times offered on the test drive form.",
    collections: [list("Test drive time slots", TIME_SLOTS.map((time) => ({ title: time })))],
  },
  {
    id: "seo",
    label: "Page Titles & SEO",
    intro: "What search engines and browser tabs show for each page.",
    collections: [list("Pages", Object.values(PAGE_SEO))],
  },
];

/* Every picture used by the content above, plus each vehicle's main photo. */
const images = [
  ...new Set([
    ...sections.flatMap((s) => s.collections.flatMap((c) => c.items.map((i) => i.image))),
    ...VEHICLES.map((v) => `/vehicles/${v.slug}/images/hero.webp`),
  ]),
].filter((src): src is string => typeof src === "string");

export const SECTIONS: Section[] = [
  ...sections,
  {
    id: "media",
    label: "Media Library",
    intro: "Pictures used across the website.",
    collections: [list("Images", images.map((image) => ({ title: image.split("/").slice(-3).join("/"), image })))],
  },
];
