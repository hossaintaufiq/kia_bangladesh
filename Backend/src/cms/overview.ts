/* The dashboard: counts from the database and from recorded visits. */
import { Router } from "express";
import { usingDefaultPassword } from "../auth/account.js";
import { db } from "../db/client.js";

const DAY = 24 * 60 * 60 * 1000;
const PERIOD = 28 * DAY;
const WEEKS = 12;

/* Content still to be completed; remove each line once it is done. */
const TODOS = [
  { title: "Official brochures needed", text: "Upload the Kia Bangladesh brochure PDF for each model." },
  { title: "Privacy, Terms and Cookie pages", text: "These pages are still to be added." },
  { title: "Carens Clavis photos needed", text: "Official images are needed for its safety and feature sections." },
  { title: "Confirm the Chittagong showroom address", text: "Please verify the address shown on the website." },
];

const countBy = <T>(list: T[], label: (item: T) => string) => {
  const counts = new Map<string, number>();
  for (const item of list) counts.set(label(item), (counts.get(label(item)) ?? 0) + 1);
  return [...counts].map(([name, value]) => ({ label: name, value })).sort((a, b) => b.value - a.value);
};

const change = (now: number, before: number) => (before ? Math.round(((now - before) / before) * 100) : 0);

export const overview = Router();

overview.get("/", async (_req, res) => {
  const now = Date.now();
  const since = (ms: number) => new Date(now - ms);

  const [vehicles, news, brochures, events, newTestDrives, newServices, newInquiries, testDrives, testDrivesBefore] = await Promise.all([
    db.vehicle.findMany({ include: { trims: { select: { id: true } } }, orderBy: { displayOrder: "asc" } }),
    db.newsArticle.findMany({ select: { category: true, status: true } }),
    db.brochure.findMany({ select: { vehicleSlug: true } }),
    db.event.findMany({ where: { createdAt: { gte: since(WEEKS * 7 * DAY) } } }),
    db.testDrive.count({ where: { status: "new" } }),
    db.serviceBooking.count({ where: { status: "new" } }),
    db.inquiry.count({ where: { status: "new" } }),
    db.testDrive.count({ where: { createdAt: { gte: since(PERIOD) } } }),
    db.testDrive.count({ where: { createdAt: { gte: since(2 * PERIOD), lt: since(PERIOD) } } }),
  ]);

  const between = (from: number, to: number) => events.filter((e) => e.createdAt.getTime() > now - from && e.createdAt.getTime() <= now - to);
  const current = between(PERIOD, -DAY);
  const previous = between(2 * PERIOD, PERIOD);
  const views = (list: typeof events) => list.filter((e) => e.type === "view");
  const visitors = (list: typeof events) => new Set(views(list).map((e) => e.visitor)).size;
  const downloads = (list: typeof events) => list.filter((e) => e.type === "brochure").length;
  const vehicleViews = views(current).filter((e) => e.vehicle);
  const names = new Map(vehicles.map((v) => [v.slug, v.name]));

  const weeks = Array.from({ length: WEEKS }, (_, i) => (WEEKS - 1 - i) * 7 * DAY);

  const kpi = (label: string, value: number, before: number) => ({
    label,
    value: value.toLocaleString("en-US"),
    change: change(value, before),
    note: "last 4 weeks",
  });

  const missingBrochures = vehicles.filter((v) => !brochures.some((b) => b.vehicleSlug === v.slug));

  res.json({
    stats: {
      vehicles: vehicles.length,
      trims: vehicles.reduce((n, v) => n + v.trims.length, 0),
      news: news.length,
      newTestDrives,
      newServices,
      newInquiries,
    },
    engagement: {
      sample: false,
      weeks: weeks.map((start) => new Date(now - start - 6 * DAY).toLocaleDateString("en-GB", { day: "numeric", month: "short" })),
      visitors: weeks.map((start) => visitors(between(start + 7 * DAY, start))),
      kpis: [
        kpi("Visitors", visitors(current), visitors(previous)),
        kpi("Page views", views(current).length, views(previous).length),
        kpi("Brochure downloads", downloads(current), downloads(previous)),
        kpi("Test drive requests", testDrives, testDrivesBefore),
      ],
      models: countBy(vehicleViews, (e) => names.get(e.vehicle!) ?? e.vehicle!),
      journey: [
        { label: "Visited the website", value: visitors(current) },
        { label: "Viewed a vehicle", value: new Set(vehicleViews.map((e) => e.visitor)).size },
        { label: "Downloaded a brochure", value: downloads(current) },
        { label: "Requested a test drive", value: testDrives },
      ],
      sources: (() => {
        const rows = countBy(views(current).filter((e) => e.source), (e) => e.source!);
        const total = rows.reduce((n, r) => n + r.value, 0);
        return rows.map((r) => ({ label: r.label, value: Math.round((r.value / total) * 100) }));
      })(),
    },
    website: {
      categories: countBy(vehicles, (v) => v.category),
      news: countBy(news.filter((n) => n.status === "published"), (n) => n.category),
      models: vehicles.map((v) => {
        const colours = (v.content as { colours?: { frames: number; items: unknown[] } }).colours;
        return {
          slug: v.slug,
          name: v.name,
          category: v.category,
          trims: v.trims.length,
          colours360: colours && colours.frames > 1 ? colours.items.length : 0,
          brochure: brochures.some((b) => b.vehicleSlug === v.slug),
        };
      }),
      attention: [
        ...(usingDefaultPassword
          ? [{ level: "critical", title: "Change the admin password", text: "The built-in password is still in use." }]
          : []),
        ...(missingBrochures.length
          ? [{ level: "warning", title: "Models without a brochure", text: missingBrochures.map((v) => v.name).join(", ") }]
          : []),
        ...TODOS.map((todo) => ({ level: "warning", ...todo })),
      ],
    },
  });
});
