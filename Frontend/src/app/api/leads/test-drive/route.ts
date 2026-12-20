import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { z } from "zod";

const schema = z.object({
  vehicleSlug: z.string().min(1).max(80),
  vehicleName: z.string().min(1).max(100),
  trimName: z.string().min(1).max(100),
  preferredDate: z.string().min(4).max(40),
  timeSlot: z.string().min(2).max(80),
  customerName: z.string().min(2).max(120),
  phone: z.string().min(6).max(40),
  email: z.string().email().max(160),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please fill in all required fields accurately." },
        { status: 400 },
      );
    }

    const referenceCode = `KBD-TD-${randomBytes(3).toString("hex").toUpperCase()}`;

    // TODO: save the lead once there is a backend.

    return NextResponse.json({
      ok: true,
      referenceCode,
    });
  } catch (err) {
    console.error("Test drive booking error:", err);
    return NextResponse.json(
      { error: "Unable to submit booking. Please call +88 01319 887 711." },
      { status: 500 },
    );
  }
}
