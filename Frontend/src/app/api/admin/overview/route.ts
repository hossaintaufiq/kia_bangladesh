import { NextResponse } from "next/server";
import { count, desc, eq } from "drizzle-orm";
import { checkDatabaseHealth, getDb } from "@/db";
import {
  contactInquiries,
  newsArticles,
  serviceAppointments,
  testDriveBookings,
  vehicles,
  vehicleTrims,
} from "@/db/schema";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const health = await checkDatabaseHealth();
  if (!health.connected) {
    return NextResponse.json({ error: health.error }, { status: 503 });
  }

  const db = getDb();
  const [
    [vehicleCount],
    [trimCount],
    [newsCount],
    [newTdCount],
    [newSvcCount],
    [newInqCount],
    recentTestDrives,
    recentServices,
    recentInquiries,
  ] = await Promise.all([
    db.select({ value: count() }).from(vehicles),
    db.select({ value: count() }).from(vehicleTrims),
    db.select({ value: count() }).from(newsArticles),
    db
      .select({ value: count() })
      .from(testDriveBookings)
      .where(eq(testDriveBookings.status, "new")),
    db
      .select({ value: count() })
      .from(serviceAppointments)
      .where(eq(serviceAppointments.status, "new")),
    db
      .select({ value: count() })
      .from(contactInquiries)
      .where(eq(contactInquiries.status, "new")),
    db
      .select()
      .from(testDriveBookings)
      .orderBy(desc(testDriveBookings.createdAt))
      .limit(5),
    db
      .select()
      .from(serviceAppointments)
      .orderBy(desc(serviceAppointments.createdAt))
      .limit(5),
    db
      .select()
      .from(contactInquiries)
      .orderBy(desc(contactInquiries.createdAt))
      .limit(5),
  ]);

  return NextResponse.json({
    db: health,
    stats: {
      vehicles: vehicleCount?.value ?? 0,
      trims: trimCount?.value ?? 0,
      news: newsCount?.value ?? 0,
      newTestDrives: newTdCount?.value ?? 0,
      newServices: newSvcCount?.value ?? 0,
      newInquiries: newInqCount?.value ?? 0,
    },
    recent: {
      testDrives: recentTestDrives,
      services: recentServices,
      inquiries: recentInquiries,
    },
  });
}
