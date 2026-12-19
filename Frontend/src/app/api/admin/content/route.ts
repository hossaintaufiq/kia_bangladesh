import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { asc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import {
  brandStories,
  heroSlides,
  servicePackages,
  showrooms,
  siteSettings,
} from "@/db/schema";
import { CONTENT_ROLES, getCurrentUser, hasRole } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  const [slides, stories, allShowrooms, packages, settingsRows] =
    await Promise.all([
      db.select().from(heroSlides).orderBy(asc(heroSlides.sortOrder), asc(heroSlides.id)),
      db.select().from(brandStories).orderBy(asc(brandStories.sortOrder), asc(brandStories.id)),
      db.select().from(showrooms).orderBy(asc(showrooms.sortOrder), asc(showrooms.id)),
      db.select().from(servicePackages).orderBy(asc(servicePackages.sortOrder), asc(servicePackages.id)),
      db.select().from(siteSettings).where(eq(siteSettings.id, "default")).limit(1),
    ]);

  return NextResponse.json({
    heroSlides: slides,
    brandStories: stories,
    showrooms: allShowrooms,
    servicePackages: packages,
    settings: settingsRows[0] ?? null,
  });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!hasRole(user, [...CONTENT_ROLES, "service_advisor"])) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const db = getDb();

  if (body.section === "hero") {
    const [row] = await db
      .insert(heroSlides)
      .values({
        title: body.title,
        text: body.text,
        cta: body.cta,
        href: body.href,
        image: body.image,
        video: body.video || null,
        sortOrder: Number(body.sortOrder ?? 0),
        active: body.active !== false,
      })
      .returning();
    revalidatePath("/");
    return NextResponse.json({ item: row }, { status: 201 });
  }

  if (body.section === "showrooms") {
    const [row] = await db
      .insert(showrooms)
      .values({
        name: body.name,
        type: body.type || "Showroom & Service Centre",
        address: body.address,
        shortAddress: body.shortAddress || body.address,
        phones: Array.isArray(body.phones) ? body.phones : [],
        email: body.email,
        mapUrl: body.mapUrl || "",
        openingHours: body.openingHours || "",
        corporateContact: body.corporateContact || "",
        isPrimary: Boolean(body.isPrimary),
        sortOrder: Number(body.sortOrder ?? 0),
      })
      .returning();
    revalidatePath("/showroom");
    return NextResponse.json({ item: row }, { status: 201 });
  }

  if (body.section === "service-packages") {
    const [row] = await db
      .insert(servicePackages)
      .values({
        slug: body.slug,
        name: body.name,
        tag: body.tag,
        summary: body.summary,
        items: Array.isArray(body.items) ? body.items : [],
        sortOrder: Number(body.sortOrder ?? 0),
        status: body.status || "published",
      })
      .returning();
    revalidatePath("/service");
    return NextResponse.json({ item: row }, { status: 201 });
  }

  return NextResponse.json({ error: "Unsupported section" }, { status: 400 });
}

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!hasRole(user, [...CONTENT_ROLES, "service_advisor"])) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const db = getDb();
  const now = new Date();

  if (body.section === "hero" && body.id) {
    const [row] = await db
      .update(heroSlides)
      .set({
        title: body.title,
        text: body.text,
        cta: body.cta,
        href: body.href,
        image: body.image,
        video: body.video || null,
        sortOrder: Number(body.sortOrder ?? 0),
        active: Boolean(body.active),
        updatedAt: now,
      })
      .where(eq(heroSlides.id, Number(body.id)))
      .returning();
    revalidatePath("/");
    return NextResponse.json({ item: row });
  }

  if (body.section === "showrooms" && body.id) {
    const [row] = await db
      .update(showrooms)
      .set({
        name: body.name,
        type: body.type,
        address: body.address,
        shortAddress: body.shortAddress,
        phones: Array.isArray(body.phones) ? body.phones : [],
        email: body.email,
        mapUrl: body.mapUrl,
        openingHours: body.openingHours,
        corporateContact: body.corporateContact,
        isPrimary: Boolean(body.isPrimary),
        updatedAt: now,
      })
      .where(eq(showrooms.id, Number(body.id)))
      .returning();
    revalidatePath("/showroom");
    return NextResponse.json({ item: row });
  }

  if (body.section === "service-packages" && body.id) {
    const [row] = await db
      .update(servicePackages)
      .set({
        name: body.name,
        tag: body.tag,
        summary: body.summary,
        items: Array.isArray(body.items) ? body.items : [],
        status: body.status || "published",
        updatedAt: now,
      })
      .where(eq(servicePackages.id, Number(body.id)))
      .returning();
    revalidatePath("/service");
    return NextResponse.json({ item: row });
  }

  if (body.section === "settings") {
    const [row] = await db
      .update(siteSettings)
      .set({
        brand: body.brand,
        distributor: body.distributor,
        parentGroup: body.parentGroup,
        warrantyHeadline: body.warrantyHeadline,
        warrantyPrivateTerm: body.warrantyPrivateTerm,
        warrantyCommercialTerm: body.warrantyCommercialTerm,
        specsDisclaimer: body.specsDisclaimer,
        facebookUrl: body.facebookUrl,
        instagramUrl: body.instagramUrl,
        youtubeUrl: body.youtubeUrl,
        linkedinUrl: body.linkedinUrl,
        updatedAt: now,
      })
      .where(eq(siteSettings.id, "default"))
      .returning();
    revalidatePath("/", "layout");
    return NextResponse.json({ item: row });
  }

  return NextResponse.json({ error: "Unsupported section or missing id" }, { status: 400 });
}

export async function DELETE(req: Request) {
  const user = await getCurrentUser();
  if (!hasRole(user, CONTENT_ROLES)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const section = searchParams.get("section");
  const id = Number(searchParams.get("id"));
  if (!section || !id) {
    return NextResponse.json({ error: "Missing section or id" }, { status: 400 });
  }

  const db = getDb();
  if (section === "hero") {
    await db.delete(heroSlides).where(eq(heroSlides.id, id));
    revalidatePath("/");
  } else if (section === "showrooms") {
    await db.delete(showrooms).where(eq(showrooms.id, id));
    revalidatePath("/showroom");
  } else if (section === "service-packages") {
    await db.delete(servicePackages).where(eq(servicePackages.id, id));
    revalidatePath("/service");
  } else if (section === "brand-stories") {
    await db.delete(brandStories).where(eq(brandStories.id, id));
    revalidatePath("/brand");
  }
  return NextResponse.json({ ok: true });
}
