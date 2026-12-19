import { asc, eq } from "drizzle-orm";
import { getDb, isDatabaseConfigured } from "@/db";
import {
  heroSlides,
  newsArticles,
  servicePackages,
  showrooms,
  siteSettings,
  vehicles,
  vehicleTrims,
} from "@/db/schema";
import { VEHICLES, getVehicle as getStaticVehicle } from "@/data/vehicles";
import type { Vehicle } from "@/data/vehicles/types";
import { KIA_BD, NEWS_ARTICLES, type NewsArticle } from "@/data/kia-bd";

export type CmsHeroSlide = {
  id?: number;
  image: string;
  video?: string | null;
  title: string;
  text: string;
  cta: string;
  href: string;
};

export const FALLBACK_HERO_SLIDES: CmsHeroSlide[] = [
  {
    image: "/kia/vehicle-2.webp",
    video: "/kia-video/hero-slide-1.mp4",
    title: "A new era of electric",
    text: "From agile urban SUVs and hybrids to the all-electric PV5, one lineup for every kind of journey in Bangladesh.",
    cta: "Explore the lineup",
    href: "/vehicles",
  },
  {
    image: "/kia/brand-background.webp",
    video: "/kia-video/main-feature-ev-lineup.mp4",
    title: "Movement that inspires",
    text: "The power of movement to unlock new ideas and endless possibilities — Kia Bangladesh since 1996.",
    cta: "Who we are",
    href: "/brand",
  },
  {
    image: "/kia/vehicle-background.webp",
    video: null,
    title: "Platform Beyond Vehicle",
    text: "A first look at Kia's purpose-built electric mobility vision, led by the modular PV5.",
    cta: "Explore Kia PV5",
    href: "/vehicles/pv5",
  },
];

export type CmsVehicle = Vehicle & {
  id?: number;
  showPrice?: boolean;
  startingPriceBdt?: string | null;
  mediaOverrides?: {
    hero?: string;
    closing?: string;
    cabin?: string;
    spotlight?: string;
    nav?: string;
  };
};

function mapRowToVehicle(
  row: typeof vehicles.$inferSelect,
  trims: (typeof vehicleTrims.$inferSelect)[],
): CmsVehicle {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    hasVideos: row.hasVideos,
    showPrice: row.showPrice,
    startingPriceBdt: row.startingPriceBdt,
    mediaOverrides: row.mediaOverrides || {},
    tagline: row.tagline,
    metaDescription: row.metaDescription,
    heroAlt: row.heroAlt,
    intro: row.content.intro,
    design: row.content.design,
    colours: row.content.colours,
    spotlight: row.content.spotlight,
    interior: row.content.interior,
    safety: row.content.safety,
    experience: row.content.experience,
    closing: row.content.closing,
    specs: {
      disclaimer: row.specsDisclaimer ?? undefined,
      trims: trims.map((t) => ({
        name: t.name,
        summary: {
          length: t.summaryLength,
          width: t.summaryWidth,
          height: t.summaryHeight,
        },
        ...t.specs,
      })),
    },
  };
}

export async function getCmsVehicles(): Promise<CmsVehicle[]> {
  if (!isDatabaseConfigured()) return [...VEHICLES];
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(vehicles)
      .where(eq(vehicles.status, "published"))
      .orderBy(asc(vehicles.displayOrder), asc(vehicles.id));
    if (rows.length === 0) return [...VEHICLES];

    const allTrims = await db
      .select()
      .from(vehicleTrims)
      .orderBy(asc(vehicleTrims.sortOrder), asc(vehicleTrims.id));

    return rows.map((row) =>
      mapRowToVehicle(
        row,
        allTrims.filter((t) => t.vehicleId === row.id),
      ),
    );
  } catch {
    return [...VEHICLES];
  }
}

export async function getCmsVehicleBySlug(slug: string): Promise<CmsVehicle | undefined> {
  if (!isDatabaseConfigured()) return getStaticVehicle(slug);
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(vehicles)
      .where(eq(vehicles.slug, slug))
      .limit(1);
    const row = rows[0];
    if (!row || row.status !== "published") return getStaticVehicle(slug);

    const trims = await db
      .select()
      .from(vehicleTrims)
      .where(eq(vehicleTrims.vehicleId, row.id))
      .orderBy(asc(vehicleTrims.sortOrder), asc(vehicleTrims.id));

    return mapRowToVehicle(row, trims);
  } catch {
    return getStaticVehicle(slug);
  }
}

export async function getCmsHeroSlides(): Promise<CmsHeroSlide[]> {
  if (!isDatabaseConfigured()) return FALLBACK_HERO_SLIDES;
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(heroSlides)
      .where(eq(heroSlides.active, true))
      .orderBy(asc(heroSlides.sortOrder), asc(heroSlides.id));
    if (rows.length === 0) return FALLBACK_HERO_SLIDES;
    return rows.map((r) => ({
      id: r.id,
      image: r.image,
      video: r.video,
      title: r.title,
      text: r.text,
      cta: r.cta,
      href: r.href,
    }));
  } catch {
    return FALLBACK_HERO_SLIDES;
  }
}

export async function getCmsNewsArticles(): Promise<NewsArticle[]> {
  if (!isDatabaseConfigured()) return [...NEWS_ARTICLES];
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(newsArticles)
      .where(eq(newsArticles.status, "published"))
      .orderBy(asc(newsArticles.sortOrder), asc(newsArticles.id));
    if (rows.length === 0) return [...NEWS_ARTICLES];
    return rows.map((r) => ({
      slug: r.slug,
      title: r.title,
      date: r.dateLabel,
      category: (["Bangladesh", "Safety & Tech", "Ownership Guides", "Global"].includes(
        r.category,
      )
        ? r.category
        : "Bangladesh") as NewsArticle["category"],
      image: r.image,
      excerpt: r.excerpt,
      body: r.body,
    }));
  } catch {
    return [...NEWS_ARTICLES];
  }
}

export async function getCmsShowrooms() {
  if (!isDatabaseConfigured()) {
    return [
      {
        id: 1,
        name: "Kia Bangladesh — Tejgaon Flagship Showroom & Service Centre",
        type: "Showroom & Service Centre",
        address: KIA_BD.address,
        shortAddress: KIA_BD.shortAddress,
        phones: [...KIA_BD.phones],
        email: KIA_BD.email,
        mapUrl: KIA_BD.mapUrl,
        openingHours: "Saturday – Thursday, 10:00 AM – 7:00 PM",
        corporateContact: KIA_BD.corporateContact,
        isPrimary: true,
      },
    ];
  }
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(showrooms)
      .orderBy(asc(showrooms.sortOrder), asc(showrooms.id));
    if (rows.length === 0) return [];
    return rows;
  } catch {
    return [];
  }
}

export async function getCmsServicePackages() {
  if (!isDatabaseConfigured()) return null;
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(servicePackages)
      .where(eq(servicePackages.status, "published"))
      .orderBy(asc(servicePackages.sortOrder), asc(servicePackages.id));
    return rows.length > 0 ? rows : null;
  } catch {
    return null;
  }
}

export async function getCmsSiteSettings() {
  if (!isDatabaseConfigured()) return null;
  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(siteSettings)
      .where(eq(siteSettings.id, "default"))
      .limit(1);
    return rows[0] ?? null;
  } catch {
    return null;
  }
}
