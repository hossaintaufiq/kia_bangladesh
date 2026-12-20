/*
 * Fills an empty database with the website's current content. Each table is
 * filled only while it is empty, so running it again never overwrites edits.
 */
import { copyFileSync, existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import type { Prisma } from "../src/generated/prisma/client.js";
import { db } from "../src/db/client.js";
import { brochurePath } from "../src/lib/storage.js";

const data = JSON.parse(readFileSync(new URL("./seed-data.json", import.meta.url), "utf8"));

async function fill(label: string, count: () => Promise<number>, insert: () => Promise<unknown>) {
  if (await count()) return console.log(`${label}: already has data, left as it is`);
  await insert();
  console.log(`${label}: seeded`);
}

await fill("vehicles", () => db.vehicle.count(), () =>
  db.$transaction(
    data.vehicles.map(({ id: _id, trims, ...vehicle }: any) =>
      db.vehicle.create({
        data: {
          ...vehicle,
          trims: { create: trims.map(({ id: _trimId, ...trim }: any, sortOrder: number) => ({ ...trim, sortOrder })) },
        },
      }),
    ),
  ),
);

const rows = <T>(list: any[]) => list.map(({ id: _id, ...row }) => row) as T[];

await fill("news", () => db.newsArticle.count(), () =>
  db.newsArticle.createMany({ data: rows<Prisma.NewsArticleCreateManyInput>(data.articles) }),
);
await fill("hero slides", () => db.heroSlide.count(), () =>
  db.heroSlide.createMany({ data: rows<Prisma.HeroSlideCreateManyInput>(data.heroSlides) }),
);
await fill("showrooms", () => db.showroom.count(), () =>
  db.showroom.createMany({ data: rows<Prisma.ShowroomCreateManyInput>(data.showrooms) }),
);
await fill("service packages", () => db.servicePackage.count(), () =>
  db.servicePackage.createMany({ data: rows<Prisma.ServicePackageCreateManyInput>(data.servicePackages) }),
);
await fill("settings", () => db.setting.count(), () =>
  db.setting.create({ data: { key: "site", value: data.settings } }),
);

for (const collection of data.collections) {
  await fill(collection.key, () => db.contentItem.count({ where: { collection: collection.key } }), () =>
    db.contentItem.createMany({
      data: collection.items.map((item: object, sortOrder: number) => ({
        collection: collection.key,
        sortOrder,
        data: item as Prisma.InputJsonValue,
      })),
    }),
  );
}

const websiteBrochures = path.resolve("../Frontend/brochures");
await fill("brochures", () => db.brochure.count(), async () => {
  for (const slug of data.brochures as string[]) {
    const source = path.join(websiteBrochures, `${slug}.pdf`);
    if (!existsSync(source)) continue;
    copyFileSync(source, brochurePath(slug));
    await db.brochure.create({
      data: { vehicleSlug: slug, originalName: `${slug}.pdf`, size: statSync(source).size },
    });
  }
});

await db.$disconnect();
