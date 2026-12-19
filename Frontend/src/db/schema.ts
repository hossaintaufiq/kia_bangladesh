import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
  index,
} from "drizzle-orm/pg-core";
import type {
  Captioned,
  SpecColorSwatch,
  SpecDimension,
  VehicleCategory,
  VehicleClip,
  VehicleColour,
} from "@/data/vehicles/types";

export type UserRole =
  | "super_admin"
  | "marketing_editor"
  | "sales_desk"
  | "service_advisor";

export type ContentStatus = "draft" | "published";

export type VehicleContentJson = {
  intro: { title: [string, string]; body: string[] };
  design: {
    filmLabel: string;
    title: [string, string];
    text: string;
    details: Captioned[];
  };
  colours: {
    title: string;
    frames: number;
    zoom: number;
    items: VehicleColour[];
  };
  spotlight: {
    title: string;
    text: string;
    alt: string;
    details: { label: string; alt: string }[];
  };
  interior: {
    title: string;
    text: string;
    cabinAlt: string;
    clips: [VehicleClip, VehicleClip];
    features: Captioned[];
  };
  safety: {
    title: string;
    items: Captioned[];
    clip: { title: string; text: string; label: string };
  };
  experience: {
    label: string;
    title: string;
    items: { title: string; text: string }[];
  };
  closing: { title: string; alt: string };
};

export type VehicleMediaOverrides = {
  hero?: string;
  closing?: string;
  cabin?: string;
  spotlight?: string;
  nav?: string;
};

export type TrimSpecsJson = {
  highlights: string[];
  exteriorColors: SpecColorSwatch[];
  interiorColors: SpecColorSwatch[];
  dimensions: SpecDimension[];
  powertrain: string[];
  exterior: string[];
  interior: string[];
  safety: string[];
  convenience: string[];
  infotainment: string[];
};

// 1. Admin Users & RBAC
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").$type<UserRole>().notNull().default("marketing_editor"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// 2. Database Sessions (HTTP-only cookie backed)
export const sessions = pgTable(
  "sessions",
  {
    id: serial("id").primaryKey(),
    tokenHash: text("token_hash").notNull().unique(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => [index("sessions_user_idx").on(t.userId)],
);

// 3. Vehicles
export const vehicles = pgTable(
  "vehicles",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull().unique(),
    name: text("name").notNull(),
    category: text("category").$type<VehicleCategory>().notNull().default("SUV"),
    status: text("status").$type<ContentStatus>().notNull().default("published"),
    displayOrder: integer("display_order").notNull().default(0),
    hasVideos: boolean("has_videos").notNull().default(false),
    showPrice: boolean("show_price").notNull().default(false),
    startingPriceBdt: text("starting_price_bdt"),
    tagline: text("tagline").notNull(),
    metaDescription: text("meta_description").notNull(),
    heroAlt: text("hero_alt").notNull(),
    specsDisclaimer: text("specs_disclaimer"),
    content: jsonb("content").$type<VehicleContentJson>().notNull(),
    mediaOverrides: jsonb("media_overrides")
      .$type<VehicleMediaOverrides>()
      .notNull()
      .default({}),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [index("vehicles_order_idx").on(t.displayOrder)],
);

// 4. Vehicle Trims & Full Specifications
export const vehicleTrims = pgTable(
  "vehicle_trims",
  {
    id: serial("id").primaryKey(),
    vehicleId: integer("vehicle_id")
      .notNull()
      .references(() => vehicles.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
    priceBdt: text("price_bdt"),
    summaryLength: text("summary_length").notNull().default("—"),
    summaryWidth: text("summary_width").notNull().default("—"),
    summaryHeight: text("summary_height").notNull().default("—"),
    specs: jsonb("specs").$type<TrimSpecsJson>().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [index("vehicle_trims_vehicle_idx").on(t.vehicleId, t.sortOrder)],
);

// 5. Newsroom Articles
export const newsArticles = pgTable("news_articles", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  dateLabel: text("date_label").notNull(),
  category: text("category").notNull().default("Bangladesh"),
  image: text("image").notNull(),
  excerpt: text("excerpt").notNull(),
  body: jsonb("body").$type<string[]>().notNull().default([]),
  featured: boolean("featured").notNull().default(false),
  status: text("status").$type<ContentStatus>().notNull().default("published"),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// 6. Brand & Discover Stories
export const brandStories = pgTable("brand_stories", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  placement: text("placement")
    .$type<"our_brand" | "our_movement" | "brand_stories" | "heritage">()
    .notNull()
    .default("brand_stories"),
  year: text("year"),
  eyebrow: text("eyebrow").notNull(),
  title: text("title").notNull(),
  summary: text("summary").notNull(),
  image: text("image").notNull(),
  ctaLabel: text("cta_label").notNull().default("Explore"),
  ctaHref: text("cta_href").notNull().default("/vehicles"),
  variant: text("variant").$type<"wide" | "narrow">().notNull().default("narrow"),
  paragraphs: jsonb("paragraphs").$type<string[]>().notNull().default([]),
  sortOrder: integer("sort_order").notNull().default(0),
  status: text("status").$type<ContentStatus>().notNull().default("published"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// 7. Showrooms & Service Centres
export const showrooms = pgTable("showrooms", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull().default("Showroom & Service Centre"),
  address: text("address").notNull(),
  shortAddress: text("short_address").notNull(),
  phones: jsonb("phones").$type<string[]>().notNull().default([]),
  email: text("email").notNull(),
  mapUrl: text("map_url").notNull(),
  openingHours: text("opening_hours"),
  corporateContact: text("corporate_contact"),
  isPrimary: boolean("is_primary").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// 8. Service Packages (My Convenience)
export const servicePackages = pgTable("service_packages", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  tag: text("tag").notNull(),
  summary: text("summary").notNull(),
  items: jsonb("items").$type<string[]>().notNull().default([]),
  sortOrder: integer("sort_order").notNull().default(0),
  status: text("status").$type<ContentStatus>().notNull().default("published"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// 9. Homepage Hero Slideshow
export const heroSlides = pgTable("hero_slides", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  text: text("text").notNull(),
  cta: text("cta").notNull(),
  href: text("href").notNull(),
  image: text("image").notNull(),
  video: text("video"),
  sortOrder: integer("sort_order").notNull().default(0),
  active: boolean("active").notNull().default(true),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// 10. Global Site Settings (Singleton)
export const siteSettings = pgTable("site_settings", {
  id: text("id").primaryKey().default("default"),
  brand: text("brand").notNull().default("Kia Bangladesh"),
  distributor: text("distributor").notNull().default("Meghna Automobiles Ltd."),
  parentGroup: text("parent_group").notNull().default("Meghna Group"),
  establishedYear: integer("established_year").notNull().default(1996),
  asiaAwardYear: integer("asia_award_year").notNull().default(1999),
  warrantyHeadline: text("warranty_headline").notNull().default("3 Years / 100,000 km"),
  warrantyPrivateTerm: text("warranty_private_term").notNull(),
  warrantyCommercialTerm: text("warranty_commercial_term").notNull(),
  specsDisclaimer: text("specs_disclaimer").notNull(),
  facebookUrl: text("facebook_url").notNull(),
  instagramUrl: text("instagram_url").notNull(),
  youtubeUrl: text("youtube_url").notNull(),
  linkedinUrl: text("linkedin_url").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// 11. Lead CRM: Test Drive Bookings
export const testDriveBookings = pgTable(
  "test_drive_bookings",
  {
    id: serial("id").primaryKey(),
    referenceCode: text("reference_code").notNull().unique(),
    vehicleSlug: text("vehicle_slug").notNull(),
    vehicleName: text("vehicle_name").notNull(),
    trimName: text("trim_name").notNull(),
    preferredDate: text("preferred_date").notNull(),
    timeSlot: text("time_slot").notNull(),
    customerName: text("customer_name").notNull(),
    phone: text("phone").notNull(),
    email: text("email").notNull(),
    status: text("status")
      .$type<"new" | "confirmed" | "completed" | "cancelled">()
      .notNull()
      .default("new"),
    internalNotes: text("internal_notes").notNull().default(""),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [index("td_status_idx").on(t.status, t.createdAt)],
);

// 12. Lead CRM: Service Appointments
export const serviceAppointments = pgTable(
  "service_appointments",
  {
    id: serial("id").primaryKey(),
    referenceCode: text("reference_code").notNull().unique(),
    model: text("model").notNull(),
    serviceType: text("service_type").notNull(),
    preferredDate: text("preferred_date").notNull(),
    registrationNo: text("registration_no").notNull().default(""),
    customerName: text("customer_name").notNull(),
    phone: text("phone").notNull(),
    email: text("email").notNull().default(""),
    customerNotes: text("customer_notes").notNull().default(""),
    status: text("status")
      .$type<"new" | "scheduled" | "in_workshop" | "completed" | "cancelled">()
      .notNull()
      .default("new"),
    internalNotes: text("internal_notes").notNull().default(""),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [index("svc_status_idx").on(t.status, t.createdAt)],
);

// 13. Lead CRM: Contact & Corporate Inquiries
export const contactInquiries = pgTable(
  "contact_inquiries",
  {
    id: serial("id").primaryKey(),
    referenceCode: text("reference_code").notNull().unique(),
    topic: text("topic").notNull(),
    name: text("name").notNull(),
    phone: text("phone").notNull(),
    email: text("email").notNull(),
    message: text("message").notNull(),
    status: text("status")
      .$type<"new" | "replied" | "closed">()
      .notNull()
      .default("new"),
    internalNotes: text("internal_notes").notNull().default(""),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [index("contact_status_idx").on(t.status, t.createdAt)],
);
