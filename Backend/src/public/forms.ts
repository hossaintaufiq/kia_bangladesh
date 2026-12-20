/* Saves what visitors send from the website's forms. */
import { randomBytes } from "node:crypto";
import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { db } from "../db/client.js";
import { notFound } from "../lib/errors.js";
import { brochurePath } from "../lib/storage.js";
import { parse } from "../lib/validate.js";
import { brochureRequestSchema, inquirySchema, serviceSchema, testDriveSchema } from "../schemas/leads.js";
import { record } from "./track.js";

const reference = (kind: string) => `KBD-${kind}-${randomBytes(4).toString("hex").toUpperCase()}`;

export const forms = Router();

forms.use(
  rateLimit({
    windowMs: 10 * 60 * 1000,
    limit: 20,
    message: { error: "Too many requests. Please try again in a few minutes." },
  }),
);

forms.post("/test-drive", async (req, res) => {
  const data = parse(testDriveSchema, req.body);
  const { referenceCode } = await db.testDrive.create({ data: { ...data, referenceCode: reference("TD") } });
  res.status(201).json({ ok: true, referenceCode });
});

forms.post("/service", async (req, res) => {
  const data = parse(serviceSchema, req.body);
  const { referenceCode } = await db.serviceBooking.create({ data: { ...data, referenceCode: reference("SVC") } });
  res.status(201).json({ ok: true, referenceCode });
});

forms.post("/contact", async (req, res) => {
  const data = parse(inquirySchema, req.body);
  const { referenceCode } = await db.inquiry.create({ data: { ...data, referenceCode: reference("INQ") } });
  res.status(201).json({ ok: true, referenceCode });
});

forms.post("/brochure", async (req, res, next) => {
  const data = parse(brochureRequestSchema, req.body);
  if (!(await db.brochure.findUnique({ where: { vehicleSlug: data.vehicleSlug } }))) throw notFound("Brochure");
  await db.brochureRequest.create({ data });
  await record(req, "brochure", data.vehicleSlug);
  res.download(brochurePath(data.vehicleSlug), `kia-${data.vehicleSlug}-brochure.pdf`, (err) => err && next(err));
});
