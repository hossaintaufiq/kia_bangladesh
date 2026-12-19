import { NextResponse } from "next/server";
import { asc, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import { users } from "@/db/schema";
import { getCurrentUser, hashPassword, hasRole } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!hasRole(user, ["super_admin"])) {
    return NextResponse.json({ error: "Super Admin required" }, { status: 403 });
  }
  const db = getDb();
  const rows = await db
    .select({
      id: users.id,
      email: users.email,
      name: users.name,
      role: users.role,
      active: users.active,
      createdAt: users.createdAt,
    })
    .from(users)
    .orderBy(asc(users.id));
  return NextResponse.json({ users: rows });
}

const createSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2).max(100),
  password: z.string().min(8).max(120),
  role: z.enum(["super_admin", "marketing_editor", "sales_desk", "service_advisor"]),
});

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!hasRole(user, ["super_admin"])) {
    return NextResponse.json({ error: "Super Admin required" }, { status: 403 });
  }

  const parsed = createSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Provide a valid email, name, role, and password (8+ chars)." },
      { status: 400 },
    );
  }

  const db = getDb();
  const passwordHash = await hashPassword(parsed.data.password);
  const [created] = await db
    .insert(users)
    .values({
      email: parsed.data.email.trim().toLowerCase(),
      name: parsed.data.name.trim(),
      passwordHash,
      role: parsed.data.role,
      active: true,
    })
    .returning({
      id: users.id,
      email: users.email,
      name: users.name,
      role: users.role,
      active: users.active,
    });

  return NextResponse.json({ user: created }, { status: 201 });
}

export async function PATCH(req: Request) {
  const current = await getCurrentUser();
  if (!hasRole(current, ["super_admin"])) {
    return NextResponse.json({ error: "Super Admin required" }, { status: 403 });
  }

  const body = (await req.json()) as {
    id: number;
    role?: "super_admin" | "marketing_editor" | "sales_desk" | "service_advisor";
    active?: boolean;
    password?: string;
  };

  if (!body.id) {
    return NextResponse.json({ error: "Missing user id" }, { status: 400 });
  }

  const db = getDb();
  const updates: Record<string, unknown> = { updatedAt: new Date() };
  if (body.role) updates.role = body.role;
  if (typeof body.active === "boolean") updates.active = body.active;
  if (body.password && body.password.length >= 8) {
    updates.passwordHash = await hashPassword(body.password);
  }

  await db.update(users).set(updates).where(eq(users.id, body.id));
  return NextResponse.json({ ok: true });
}
