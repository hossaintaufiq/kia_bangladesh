/*
 * Writes prisma/seed-data.json from the website's built-in content, so a new
 * database starts with exactly what the site shows. Run: npm run content:export
 */
import { writeFileSync } from "node:fs";
import { adminFetch } from "../../Frontend/src/data/admin";
import { SECTIONS } from "../../Frontend/src/data/admin-sections";
import { SHOWROOMS } from "../../Frontend/src/data/kia-bd";
import { BROCHURES } from "../../Frontend/src/data/vehicles/brochures";
import { OUR_BRAND_STORIES } from "../../Frontend/src/data/site/brand";
import { PAGE_SEO } from "../../Frontend/src/data/site/seo";

const read = async (section: string) => (await adminFetch(`/api/admin/${section}`)).json();

/* Lists whose entries are looked up by name in the code: fixed, not add/delete. */
const KEYED: Record<string, object> = { "brand.our-brand": OUR_BRAND_STORIES, "seo.pages": PAGE_SEO };

const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

async function main() {
  const [{ vehicles }, { articles }, content] = await Promise.all([read("vehicles"), read("news"), read("content")]);

  const collections = SECTIONS.filter((s) => s.id !== "brochures" && s.id !== "media").flatMap((section) =>
    section.collections.map((c) => {
      const key = `${section.id}.${slugify(c.name)}`;
      const keys = KEYED[key] && Object.keys(KEYED[key]);
      return {
        key,
        section: section.id,
        sectionLabel: section.label,
        intro: section.intro,
        name: c.name,
        fixed: Boolean(keys),
        items: keys ? c.items.map((item, i) => ({ key: keys[i], ...item })) : c.items,
      };
    }),
  );

  const showrooms = SHOWROOMS.map((s, i) => ({
    ...content.showrooms[0],
    city: s.city,
    label: s.label,
    name: s.title,
    address: s.address,
    shortAddress: i === 0 ? content.showrooms[0].shortAddress : s.address,
    mapUrl: s.mapUrl,
    embedUrl: s.embedUrl,
    isPrimary: i === 0,
    sortOrder: i,
    ...(i > 0 && { type: "Showroom", phones: [], openingHours: null, corporateContact: null }),
  }));

  const data = {
    vehicles,
    articles,
    heroSlides: content.heroSlides,
    showrooms,
    servicePackages: content.servicePackages.map((p: object, i: number) => ({ ...p, sortOrder: i })),
    settings: content.settings,
    brochures: BROCHURES,
    collections,
  };
  writeFileSync(new URL("../prisma/seed-data.json", import.meta.url), JSON.stringify(data, null, 1) + "\n");
  console.log(`${vehicles.length} vehicles, ${articles.length} articles, ${collections.length} lists`);
}

main();
