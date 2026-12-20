/* What the website shows: published content only, readable without signing in. */
import { Router } from "express";
import { db } from "../db/client.js";

export const site = Router();

const bySortOrder = [{ sortOrder: "asc" as const }, { id: "asc" as const }];

site.get("/", async (_req, res) => {
  const [vehicles, news, heroSlides, showrooms, servicePackages, settings, lists, brochures] = await Promise.all([
    db.vehicle.findMany({
      where: { status: "published" },
      include: { trims: { orderBy: { sortOrder: "asc" } } },
      orderBy: [{ displayOrder: "asc" }, { id: "asc" }],
    }),
    db.newsArticle.findMany({ where: { status: "published" }, orderBy: bySortOrder }),
    db.heroSlide.findMany({ where: { active: true }, orderBy: bySortOrder }),
    db.showroom.findMany({ orderBy: bySortOrder }),
    db.servicePackage.findMany({ where: { status: "published" }, orderBy: bySortOrder }),
    db.setting.findUnique({ where: { key: "site" } }),
    db.contentItem.findMany({ orderBy: bySortOrder }),
    db.brochure.findMany({ select: { vehicleSlug: true } }),
  ]);

  const collections: Record<string, unknown[]> = {};
  for (const item of lists) (collections[item.collection] ??= []).push(item.data);

  res.json({
    vehicles,
    news,
    heroSlides,
    showrooms,
    servicePackages,
    settings: settings?.value ?? {},
    collections,
    brochures: brochures.map((b) => b.vehicleSlug),
  });
});
