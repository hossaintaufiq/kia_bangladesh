import { Router } from "express";
import { z } from "zod";
import { db } from "../db/client.js";
import { parse } from "../lib/validate.js";

const newestFirst = { orderBy: { createdAt: "desc" as const } };

/* Each kind of lead, its allowed statuses and its export columns. */
const KINDS = {
  "test-drives": {
    table: db.testDrive,
    statuses: ["new", "confirmed", "completed", "cancelled"],
    columns: ["referenceCode", "createdAt", "status", "customerName", "phone", "email", "vehicleName", "trimName", "preferredDate", "timeSlot", "internalNotes"],
  },
  services: {
    table: db.serviceBooking,
    statuses: ["new", "scheduled", "in_workshop", "completed", "cancelled"],
    columns: ["referenceCode", "createdAt", "status", "customerName", "phone", "email", "model", "serviceType", "preferredDate", "registrationNo", "customerNotes", "internalNotes"],
  },
  inquiries: {
    table: db.inquiry,
    statuses: ["new", "replied", "closed"],
    columns: ["referenceCode", "createdAt", "status", "name", "phone", "email", "topic", "message", "internalNotes"],
  },
  brochures: {
    table: db.brochureRequest,
    statuses: [],
    columns: ["createdAt", "vehicleName", "name", "phone", "email", "address"],
  },
} as const;

type Kind = keyof typeof KINDS;
const kindParam = z.object({ kind: z.enum(Object.keys(KINDS) as [Kind, ...Kind[]]) });
const itemParam = kindParam.extend({ id: z.coerce.number().int().positive() });

// The four Prisma models share these calls, which is all that is used here.
const tableOf = (kind: Kind) =>
  KINDS[kind].table as unknown as {
    findMany(args: object): Promise<Record<string, unknown>[]>;
    update(args: object): Promise<unknown>;
    delete(args: object): Promise<unknown>;
  };

/* Text a visitor typed must not run as a formula when opened in a spreadsheet. */
const cell = (value: unknown) => {
  const s = value instanceof Date ? value.toISOString() : String(value ?? "");
  return `"${(/^[=+\-@\t\r]/.test(s) ? `'${s}` : s).replaceAll('"', '""')}"`;
};

export const leads = Router();

leads.get("/", async (_req, res) => {
  const [testDrives, services, inquiries, brochureRequests] = await Promise.all([
    db.testDrive.findMany(newestFirst),
    db.serviceBooking.findMany(newestFirst),
    db.inquiry.findMany(newestFirst),
    db.brochureRequest.findMany(newestFirst),
  ]);
  res.json({ testDrives, services, inquiries, brochureRequests });
});

leads.get("/:kind/export.csv", async (req, res) => {
  const { kind } = parse(kindParam, req.params);
  const { columns } = KINDS[kind];
  const rows = await tableOf(kind).findMany(newestFirst);
  const csv = [columns.join(","), ...rows.map((row) => columns.map((c) => cell(row[c])).join(","))].join("\r\n");
  // The byte order mark makes Excel read Bangla and other non-Latin text correctly.
  res.attachment(`kia-${kind}-${new Date().toISOString().slice(0, 10)}.csv`).type("text/csv; charset=utf-8").send(`\uFEFF${csv}`);
});

leads.patch("/:kind/:id", async (req, res) => {
  const { kind, id } = parse(itemParam, req.params);
  const changes = parse(
    z
      .object({ status: z.enum(KINDS[kind].statuses as unknown as [string, ...string[]]), internalNotes: z.string().max(2000) })
      .partial(),
    req.body,
  );
  res.json({ lead: await tableOf(kind).update({ where: { id }, data: changes }) });
});

leads.delete("/:kind/:id", async (req, res) => {
  const { kind, id } = parse(itemParam, req.params);
  await tableOf(kind).delete({ where: { id } });
  res.json({ ok: true });
});
