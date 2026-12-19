import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { z } from "zod";
import { getDb, isDatabaseConfigured } from "@/db";
import { contactInquiries } from "@/db/schema";

const schema = z.object({
  topic: z.string().min(1).max(150),
  name: z.string().min(2).max(120),
  phone: z.string().min(6).max(40),
  email: z.string().email().max(160),
  message: z.string().min(4).max(3000),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please complete all required contact fields." },
        { status: 400 },
      );
    }

    const referenceCode = `KBD-INQ-${randomBytes(3).toString("hex").toUpperCase()}`;

    if (isDatabaseConfigured()) {
      const db = getDb();
      await db.insert(contactInquiries).values({
        referenceCode,
        ...parsed.data,
        status: "new",
      });
    }

    return NextResponse.json({
      ok: true,
      referenceCode,
      storedInDb: isDatabaseConfigured(),
    });
  } catch (err) {
    console.error("Contact inquiry error:", err);
    return NextResponse.json(
      { error: "Unable to send inquiry right now. Please email kiabd@mnubd.com." },
      { status: 500 },
    );
  }
}
