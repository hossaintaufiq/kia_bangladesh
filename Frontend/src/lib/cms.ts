import { asc, eq } from "drizzle-orm";
import { getDb, isDatabaseConfigured } from "@/db";
import { vehicles, vehicleTrims } from "@/db/schema";
import { getVehicle as getStaticVehicle } from "@/data/vehicles";
import type { Vehicle } from "@/data/vehicles/types";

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
