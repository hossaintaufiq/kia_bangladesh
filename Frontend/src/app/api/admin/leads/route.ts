import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";
import { getDb } from "@/db";
import {
  contactInquiries,
  serviceAppointments,
  testDriveBookings,
} from "@/db/schema";
import { getCurrentUser, hasRole, LEAD_ROLES } from "@/lib/auth";

export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!hasRole(user, LEAD_ROLES)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  const { searchParams } = new URL(req.url);
  const format = searchParams.get("format");
  const type = searchParams.get("type") || "all";

  const [testDrives, services, inquiries] = await Promise.all([
    type === "all" || type === "test-drives"
      ? db.select().from(testDriveBookings).orderBy(desc(testDriveBookings.createdAt))
      : Promise.resolve([]),
    type === "all" || type === "services"
      ? db.select().from(serviceAppointments).orderBy(desc(serviceAppointments.createdAt))
      : Promise.resolve([]),
    type === "all" || type === "inquiries"
      ? db.select().from(contactInquiries).orderBy(desc(contactInquiries.createdAt))
      : Promise.resolve([]),
  ]);

  if (format === "csv") {
    const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const rows: string[] = [];
    if (type === "test-drives") {
      rows.push("Reference,Date Created,Customer,Phone,Email,Vehicle,Trim,Preferred Date,Time Slot,Status,Notes");
      for (const r of testDrives) {
        rows.push(
          [
            r.referenceCode,
            r.createdAt.toISOString(),
            r.customerName,
            r.phone,
            r.email,
            r.vehicleName,
            r.trimName,
            r.preferredDate,
            r.timeSlot,
            r.status,
            r.internalNotes,
          ]
            .map(esc)
            .join(","),
        );
      }
    } else if (type === "services") {
      rows.push("Reference,Date Created,Customer,Phone,Email,Model,Service Type,Reg No,Preferred Date,Status,Customer Notes,Internal Notes");
      for (const r of services) {
        rows.push(
          [
            r.referenceCode,
            r.createdAt.toISOString(),
            r.customerName,
            r.phone,
            r.email,
            r.model,
            r.serviceType,
            r.registrationNo,
            r.preferredDate,
            r.status,
            r.customerNotes,
            r.internalNotes,
          ]
            .map(esc)
            .join(","),
        );
      }
    } else {
      rows.push("Reference,Date Created,Name,Phone,Email,Topic,Message,Status,Internal Notes");
      for (const r of inquiries) {
        rows.push(
          [
            r.referenceCode,
            r.createdAt.toISOString(),
            r.name,
            r.phone,
            r.email,
            r.topic,
            r.message,
            r.status,
            r.internalNotes,
          ]
            .map(esc)
            .join(","),
        );
      }
    }

    return new NextResponse(rows.join("\n"), {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="kia-bd-${type}-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  }

  return NextResponse.json({ testDrives, services, inquiries });
}

const patchSchema = z.object({
  type: z.enum(["test-drives", "services", "inquiries"]),
  id: z.number().int().positive(),
  status: z.string().min(2).max(40).optional(),
  internalNotes: z.string().max(2000).optional(),
});

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!hasRole(user, LEAD_ROLES)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = patchSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const db = getDb();
  const { type, id, status, internalNotes } = parsed.data;
  const now = new Date();

  if (type === "test-drives") {
    await db
      .update(testDriveBookings)
      .set({
        ...(status ? { status: status as "new" | "confirmed" | "completed" | "cancelled" } : {}),
        ...(internalNotes !== undefined ? { internalNotes } : {}),
        updatedAt: now,
      })
      .where(eq(testDriveBookings.id, id));
  } else if (type === "services") {
    await db
      .update(serviceAppointments)
      .set({
        ...(status ? { status: status as "new" | "scheduled" | "in_workshop" | "completed" | "cancelled" } : {}),
        ...(internalNotes !== undefined ? { internalNotes } : {}),
        updatedAt: now,
      })
      .where(eq(serviceAppointments.id, id));
  } else {
    await db
      .update(contactInquiries)
      .set({
        ...(status ? { status: status as "new" | "replied" | "closed" } : {}),
        ...(internalNotes !== undefined ? { internalNotes } : {}),
        updatedAt: now,
      })
      .where(eq(contactInquiries.id, id));
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const user = await getCurrentUser();
  if (!hasRole(user, ["super_admin"])) {
    return NextResponse.json({ error: "Super Admin required" }, { status: 403 });
  }

  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const id = Number(searchParams.get("id"));
  if (!type || !id) {
    return NextResponse.json({ error: "Missing type or id" }, { status: 400 });
  }

  const db = getDb();
  if (type === "test-drives") {
    await db.delete(testDriveBookings).where(eq(testDriveBookings.id, id));
  } else if (type === "services") {
    await db.delete(serviceAppointments).where(eq(serviceAppointments.id, id));
  } else if (type === "inquiries") {
    await db.delete(contactInquiries).where(eq(contactInquiries.id, id));
  }
  return NextResponse.json({ ok: true });
}
