import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getCurrentUser } from "@/lib/auth";
import { checkDatabaseHealth } from "@/db";

export async function GET() {
  // Ensure this endpoint is always dynamically evaluated per request
  await cookies();
  const [user, health] = await Promise.all([
    getCurrentUser(),
    checkDatabaseHealth(),
  ]);
  return NextResponse.json({ user, db: health });
}
