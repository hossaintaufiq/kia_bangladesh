import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { asc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import {
  vehicles,
  vehicleTrims,
  type TrimSpecsJson,
  type VehicleContentJson,
  type VehicleMediaOverrides,
} from "@/db/schema";
import { CONTENT_ROLES, getCurrentUser, hasRole } from "@/lib/auth";
import type { VehicleCategory } from "@/data/vehicles/types";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const id = Number(rawId);
  if (!Number.isFinite(id)) {
    return NextResponse.json({ error: "Invalid vehicle id" }, { status: 400 });
  }

  const db = getDb();
  const [row] = await db.select().from(vehicles).where(eq(vehicles.id, id)).limit(1);
  if (!row) {
    return NextResponse.json({ error: "Vehicle not found" }, { status: 404 });
  }

  const trims = await db
    .select()
    .from(vehicleTrims)
    .where(eq(vehicleTrims.vehicleId, id))
    .orderBy(asc(vehicleTrims.sortOrder), asc(vehicleTrims.id));

  return NextResponse.json({ vehicle: { ...row, trims } });
}

type TrimInput = {
  id?: number;
  name: string;
  priceBdt?: string | null;
  summaryLength: string;
  summaryWidth: string;
  summaryHeight: string;
  specs: TrimSpecsJson;
};

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!hasRole(user, CONTENT_ROLES)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const id = Number(rawId);
  if (!Number.isFinite(id)) {
    return NextResponse.json({ error: "Invalid vehicle id" }, { status: 400 });
  }

  const body = (await req.json()) as {
    name?: string;
    slug?: string;
    category?: VehicleCategory;
    status?: "draft" | "published";
    displayOrder?: number;
    hasVideos?: boolean;
    showPrice?: boolean;
    startingPriceBdt?: string | null;
    tagline?: string;
    metaDescription?: string;
    heroAlt?: string;
    specsDisclaimer?: string | null;
    content?: VehicleContentJson;
    mediaOverrides?: VehicleMediaOverrides;
    trims?: TrimInput[];
  };

  const db = getDb();
  const [existing] = await db
    .select()
    .from(vehicles)
    .where(eq(vehicles.id, id))
    .limit(1);

  if (!existing) {
    return NextResponse.json({ error: "Vehicle not found" }, { status: 404 });
  }

  const [updated] = await db
    .update(vehicles)
    .set({
      ...(body.name !== undefined ? { name: body.name } : {}),
      ...(body.slug !== undefined ? { slug: body.slug } : {}),
      ...(body.category !== undefined ? { category: body.category } : {}),
      ...(body.status !== undefined ? { status: body.status } : {}),
      ...(body.displayOrder !== undefined ? { displayOrder: body.displayOrder } : {}),
      ...(body.hasVideos !== undefined ? { hasVideos: body.hasVideos } : {}),
      ...(body.showPrice !== undefined ? { showPrice: body.showPrice } : {}),
      ...(body.startingPriceBdt !== undefined ? { startingPriceBdt: body.startingPriceBdt } : {}),
      ...(body.tagline !== undefined ? { tagline: body.tagline } : {}),
      ...(body.metaDescription !== undefined ? { metaDescription: body.metaDescription } : {}),
      ...(body.heroAlt !== undefined ? { heroAlt: body.heroAlt } : {}),
      ...(body.specsDisclaimer !== undefined ? { specsDisclaimer: body.specsDisclaimer } : {}),
      ...(body.content !== undefined ? { content: body.content } : {}),
      ...(body.mediaOverrides !== undefined ? { mediaOverrides: body.mediaOverrides } : {}),
      updatedAt: new Date(),
    })
    .where(eq(vehicles.id, id))
    .returning();

  // If trims array was supplied, replace trims cleanly in order
  if (Array.isArray(body.trims)) {
    await db.delete(vehicleTrims).where(eq(vehicleTrims.vehicleId, id));
    for (let i = 0; i < body.trims.length; i++) {
      const t = body.trims[i];
      await db.insert(vehicleTrims).values({
        vehicleId: id,
        name: t.name,
        sortOrder: i,
        priceBdt: t.priceBdt ?? null,
        summaryLength: t.summaryLength || "—",
        summaryWidth: t.summaryWidth || "—",
        summaryHeight: t.summaryHeight || "—",
        specs: t.specs,
        updatedAt: new Date(),
      });
    }
  }

  revalidatePath("/");
  revalidatePath("/vehicles");
  revalidatePath(`/vehicles/${updated.slug}`);
  revalidatePath("/showroom");

  return NextResponse.json({ ok: true, vehicle: updated });
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> },
) {
  const user = await getCurrentUser();
  if (!hasRole(user, ["super_admin"])) {
    return NextResponse.json({ error: "Super Admin required" }, { status: 403 });
  }

  const { id: rawId } = await context.params;
  const id = Number(rawId);
  const db = getDb();
  const [deleted] = await db
    .delete(vehicles)
    .where(eq(vehicles.id, id))
    .returning();

  if (deleted) {
    revalidatePath("/");
    revalidatePath("/vehicles");
    revalidatePath(`/vehicles/${deleted.slug}`);
  }
  return NextResponse.json({ ok: true });
}
