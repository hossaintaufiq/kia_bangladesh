import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { z } from "zod";

const schema = z.object({
  model: z.string().min(1).max(100),
  serviceType: z.string().min(1).max(150),
  preferredDate: z.string().min(4).max(40),
  registrationNo: z.string().max(80).optional().default(""),
  customerName: z.string().min(2).max(120),
  phone: z.string().min(6).max(40),
  email: z.string().email().max(160).optional().or(z.literal("")),
  customerNotes: z.string().max(1500).optional().default(""),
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

    const referenceCode = `KBD-SVC-${randomBytes(3).toString("hex").toUpperCase()}`;

    // TODO: save the lead once there is a backend.

    return NextResponse.json({
      ok: true,
      referenceCode,
    });
  } catch (err) {
    console.error("Service appointment error:", err);
    return NextResponse.json(
      { error: "Unable to submit service request. Please call +88 01319 887 711." },
      { status: 500 },
    );
  }
}
