/* What the website's forms send. */
import { z } from "zod";
import { optionalText, slug, text } from "./fields.js";

const email = z.string().trim().pipe(z.email().max(160));
const phone = z.string().trim().min(6, "enter a phone number").max(40);
const name = z.string().trim().min(2).max(120);
const optionalEmail = z.union([z.literal(""), email]);

export const testDriveSchema = z.object({
  vehicleSlug: slug,
  vehicleName: text(100),
  trimName: text(100),
  preferredDate: z.string().trim().min(4).max(40),
  timeSlot: z.string().trim().min(2).max(80),
  customerName: name,
  phone,
  email,
});

export const serviceSchema = z.object({
  model: text(100),
  serviceType: text(150),
  preferredDate: z.string().trim().min(4).max(40),
  registrationNo: optionalText(80).default(""),
  customerName: name,
  phone,
  email: optionalEmail.default(""),
  customerNotes: optionalText(1500).default(""),
});

export const inquirySchema = z.object({
  topic: text(150),
  name,
  phone,
  email,
  message: z.string().trim().min(4).max(3000),
});

export const brochureRequestSchema = z
  .object({
    vehicleSlug: slug,
    vehicleName: text(100),
    name,
    email: optionalEmail,
    phone: z.union([z.literal(""), phone]),
    address: z.string().trim().min(5).max(500),
  })
  .refine((d) => d.email || d.phone, "Enter an email address or a phone number.");

export const trackSchema = z.object({
  path: z.string().startsWith("/").max(300),
  referrer: z.string().max(500).optional(),
});
