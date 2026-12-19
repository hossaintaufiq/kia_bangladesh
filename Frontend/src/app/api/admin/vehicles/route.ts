import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { asc } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { vehicles, vehicleTrims } from "@/db/schema";
import { CONTENT_ROLES, getCurrentUser, hasRole } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  const [allVehicles, allTrims] = await Promise.all([
    db.select().from(vehicles).orderBy(asc(vehicles.displayOrder), asc(vehicles.id)),
    db.select().from(vehicleTrims).orderBy(asc(vehicleTrims.sortOrder), asc(vehicleTrims.id)),
  ]);

  const data = allVehicles.map((v) => ({
    ...v,
    trims: allTrims.filter((t) => t.vehicleId === v.id),
  }));

  return NextResponse.json({ vehicles: data });
}

const createVehicleSchema = z.object({
  slug: z.string().min(2).max(60).regex(/^[a-z0-9-]+$/),
  name: z.string().min(1).max(80),
  category: z.enum(["SUV", "MPV", "Sedan", "PBV"]),
  tagline: z.string().min(2).max(240),
  metaDescription: z.string().min(2).max(320).optional(),
  status: z.enum(["draft", "published"]).optional().default("draft"),
  showPrice: z.boolean().optional().default(false),
  startingPriceBdt: z.string().nullable().optional(),
});

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!hasRole(user, CONTENT_ROLES)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = createVehicleSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid vehicle payload", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const d = parsed.data;
  const db = getDb();

  const [created] = await db
    .insert(vehicles)
    .values({
      slug: d.slug,
      name: d.name,
      category: d.category,
      status: d.status,
      displayOrder: 99,
      hasVideos: false,
      showPrice: d.showPrice,
      startingPriceBdt: d.startingPriceBdt ?? null,
      tagline: d.tagline,
      metaDescription: d.metaDescription || `Explore the Kia ${d.name} in Bangladesh.`,
      heroAlt: `Kia ${d.name}`,
      content: {
        intro: {
          title: [`Meet the Kia ${d.name}`, "Designed for Bangladesh"],
          body: [d.tagline],
        },
        design: {
          filmLabel: `Kia ${d.name} design`,
          title: ["Bold presence,", "refined details"],
          text: d.tagline,
          details: [],
        },
        colours: {
          title: "Exterior finish",
          frames: 1,
          zoom: 0.85,
          items: [{ key: "default", name: "Glacier White Pearl", swatch: "#eceeef" }],
        },
        spotlight: {
          title: "Connected technology",
          text: "Intelligent connectivity and driver assistance built around you.",
          alt: `Kia ${d.name} spotlight`,
          details: [],
        },
        interior: {
          title: "Refined cabin comfort",
          text: "Thoughtful ergonomics and modern infotainment across every seat.",
          cabinAlt: `Kia ${d.name} interior`,
          clips: [
            { title: "Panoramic cockpit", text: "Wide digital displays.", label: "Cockpit" },
            { title: "Cabin comfort", text: "Premium seating.", label: "Comfort" },
          ],
          features: [],
        },
        safety: {
          title: "Safety engineered around you",
          items: [],
          clip: { title: "Active safety", text: "Confidence on every drive.", label: "Safety" },
        },
        experience: {
          label: `Inside Kia ${d.name}`,
          title: "Built for every journey",
          items: [],
        },
        closing: {
          title: `Experience Kia ${d.name} in Bangladesh`,
          alt: `Kia ${d.name}`,
        },
      },
      mediaOverrides: {},
    })
    .returning();

  await db.insert(vehicleTrims).values({
    vehicleId: created.id,
    name: "Standard",
    sortOrder: 0,
    summaryLength: "—",
    summaryWidth: "—",
    summaryHeight: "—",
    specs: {
      highlights: [],
      exteriorColors: [{ name: "Glacier White Pearl", swatch: "#eceeef" }],
      interiorColors: [{ name: "Black Interior", swatch: "#1a1d21" }],
      dimensions: [],
      powertrain: [],
      exterior: [],
      interior: [],
      safety: [],
      convenience: [],
      infotainment: [],
    },
  });

  revalidatePath("/");
  revalidatePath("/vehicles");
  revalidatePath(`/vehicles/${created.slug}`);

  return NextResponse.json({ vehicle: created }, { status: 201 });
}
