import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { asc, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { newsArticles } from "@/db/schema";
import { CONTENT_ROLES, getCurrentUser, hasRole } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = getDb();
  const rows = await db
    .select()
    .from(newsArticles)
    .orderBy(asc(newsArticles.sortOrder), asc(newsArticles.id));
  return NextResponse.json({ articles: rows });
}

const articleSchema = z.object({
  id: z.number().int().positive().optional(),
  slug: z.string().min(2).max(120),
  title: z.string().min(3).max(240),
  dateLabel: z.string().min(2).max(60),
  category: z.enum(["Bangladesh", "Safety & Tech", "Ownership Guides", "Global"]),
  image: z.string().min(1),
  excerpt: z.string().min(5).max(500),
  body: z.array(z.string()).min(1),
  featured: z.boolean().optional().default(false),
  status: z.enum(["draft", "published"]).optional().default("published"),
  sortOrder: z.number().int().optional().default(0),
});

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!hasRole(user, CONTENT_ROLES)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const parsed = articleSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid article fields" }, { status: 400 });
  }

  const db = getDb();
  const [created] = await db
    .insert(newsArticles)
    .values({
      slug: parsed.data.slug,
      title: parsed.data.title,
      dateLabel: parsed.data.dateLabel,
      category: parsed.data.category,
      image: parsed.data.image,
      excerpt: parsed.data.excerpt,
      body: parsed.data.body,
      featured: parsed.data.featured,
      status: parsed.data.status,
      sortOrder: parsed.data.sortOrder,
    })
    .returning();

  revalidatePath("/newsroom");
  return NextResponse.json({ article: created }, { status: 201 });
}

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!hasRole(user, CONTENT_ROLES)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const parsed = articleSchema.extend({ id: z.number().int().positive() }).safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid article fields" }, { status: 400 });
  }

  const db = getDb();
  const { id, ...rest } = parsed.data;
  const [updated] = await db
    .update(newsArticles)
    .set({ ...rest, updatedAt: new Date() })
    .where(eq(newsArticles.id, id))
    .returning();

  revalidatePath("/newsroom");
  return NextResponse.json({ article: updated });
}

export async function DELETE(req: Request) {
  const user = await getCurrentUser();
  if (!hasRole(user, CONTENT_ROLES)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

  const db = getDb();
  await db.delete(newsArticles).where(eq(newsArticles.id, id));
  revalidatePath("/newsroom");
  return NextResponse.json({ ok: true });
}
