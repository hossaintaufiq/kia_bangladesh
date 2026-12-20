import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { getDb, isDatabaseConfigured } from "@/db";
import { contactInquiries } from "@/db/schema";
import { BROCHURES } from "@/data/vehicles/brochures";

const schema = z
  .object({
    vehicleSlug: z.string().refine((s) => BROCHURES.includes(s)),
    vehicleName: z.string().min(1).max(100),
    name: z.string().trim().min(2).max(120),
    email: z.union([z.literal(""), z.string().trim().email().max(160)]),
    phone: z.union([z.literal(""), z.string().trim().min(6).max(40)]),
    address: z.string().trim().min(5).max(500),
  })
  .refine((d) => d.email || d.phone);

export async function POST(req: Request) {
  try {
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Please fill in all required fields accurately." }, { status: 400 });
    }
    const { vehicleSlug, vehicleName, name, email, phone, address } = parsed.data;
    const pdf = await readFile(path.join(process.cwd(), "brochures", `${vehicleSlug}.pdf`));

    // Saved as an inquiry, so it shows up in the admin Leads screen.
    if (isDatabaseConfigured()) {
      await getDb().insert(contactInquiries).values({
        referenceCode: `KBD-BR-${randomBytes(3).toString("hex").toUpperCase()}`,
        topic: `Brochure request: ${vehicleName}`,
        name,
        email,
        phone,
        message: `Address: ${address}`,
        status: "new",
      });
    }

    return new NextResponse(new Uint8Array(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="kia-${vehicleSlug}-brochure.pdf"`,
      },
    });
  } catch (err) {
    console.error("Brochure request error:", err);
    return NextResponse.json(
      { error: "Unable to send the brochure. Please call +88 01319 887 711." },
      { status: 500 },
    );
  }
}
