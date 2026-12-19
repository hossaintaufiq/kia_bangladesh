import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { and, eq, gt } from "drizzle-orm";
import { getDb, isDatabaseConfigured } from "@/db";
import { sessions, users, type UserRole } from "@/db/schema";

export const SESSION_COOKIE = "kia_bd_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

export type AuthUser = {
  id: number;
  email: string;
  name: string;
  role: UserRole;
};

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(
  password: string,
  hash: string,
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSession(userId: number): Promise<void> {
  const db = getDb();
  const rawToken = randomBytes(32).toString("hex");
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await db.insert(sessions).values({
    tokenHash,
    userId,
    expiresAt,
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token && isDatabaseConfigured()) {
    try {
      const db = getDb();
      await db.delete(sessions).where(eq(sessions.tokenHash, hashToken(token)));
    } catch {
      // ignore if DB unreachable on logout
    }
  }
  cookieStore.delete(SESSION_COOKIE);
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  if (!isDatabaseConfigured()) return null;

  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  try {
    const db = getDb();
    const now = new Date();
    const rows = await db
      .select({
        id: users.id,
        email: users.email,
        name: users.name,
        role: users.role,
        active: users.active,
      })
      .from(sessions)
      .innerJoin(users, eq(sessions.userId, users.id))
      .where(
        and(
          eq(sessions.tokenHash, hashToken(token)),
          gt(sessions.expiresAt, now),
        ),
      )
      .limit(1);

    const row = rows[0];
    if (!row || !row.active) return null;

    return {
      id: row.id,
      email: row.email,
      name: row.name,
      role: row.role,
    };
  } catch {
    return null;
  }
}

export const ROLE_LABELS: Record<UserRole, string> = {
  super_admin: "Super Admin",
  marketing_editor: "Marketing Editor",
  sales_desk: "Sales Desk",
  service_advisor: "Service Advisor",
};

export function hasRole(
  user: AuthUser | null,
  allowed: readonly UserRole[],
): boolean {
  if (!user) return false;
  if (user.role === "super_admin") return true;
  return allowed.includes(user.role);
}

export const CONTENT_ROLES: readonly UserRole[] = [
  "super_admin",
  "marketing_editor",
];

export const LEAD_ROLES: readonly UserRole[] = [
  "super_admin",
  "sales_desk",
  "service_advisor",
  "marketing_editor",
];
