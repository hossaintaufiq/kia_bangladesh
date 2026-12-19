import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

try {
  process.loadEnvFile(".env.local");
} catch {
  // .env.local optional (e.g. Docker / VPS uses container env vars)
}

import { getDb } from "./index";
import {
  brandStories,
  heroSlides,
  newsArticles,
  servicePackages,
  showrooms,
  siteSettings,
  users,
  vehicles,
  vehicleTrims,
} from "./schema";
import { VEHICLES } from "@/data/vehicles";
import { KIA_BD, NEWS_ARTICLES } from "@/data/kia-bd";

const DEFAULT_HERO_SLIDES = [
  {
    image: "/kia/vehicle-2.webp",
    video: "/kia-video/hero-slide-1.mp4",
    title: "A new era of electric",
    text: "From agile urban SUVs and hybrids to the all-electric PV5, one lineup for every kind of journey in Bangladesh.",
    cta: "Explore the lineup",
    href: "/vehicles",
  },
  {
    image: "/kia/brand-background.webp",
    video: "/kia-video/main-feature-ev-lineup.mp4",
    title: "Movement that inspires",
    text: "The power of movement to unlock new ideas and endless possibilities — Kia Bangladesh since 1996.",
    cta: "Who we are",
    href: "/brand",
  },
  {
    image: "/kia/vehicle-background.webp",
    video: null,
    title: "Platform Beyond Vehicle",
    text: "A first look at Kia's purpose-built electric mobility vision, led by the modular PV5.",
    cta: "Explore Kia PV5",
    href: "/vehicles/pv5",
  },
];

const DEFAULT_SERVICE_PACKAGES = [
  {
    slug: "essential",
    name: "My Convenience Essential",
    tag: "Ideal for Daily Dhaka Commutes",
    summary:
      "Covers routine scheduled inspections, genuine engine oil & filter changes, fluid top-ups and brake safety checks tailored for stop-and-go city driving.",
    items: [
      "Kia Genuine engine oil & oil filter replacement",
      "Air filter & cabin AC filter inspection / cleaning",
      "Brake pad, fluid & tyre pressure (TPMS) check",
      "Battery health & electrical diagnostic scan",
      "Complimentary exterior wash & interior vacuum",
    ],
  },
  {
    slug: "plus",
    name: "My Convenience Plus",
    tag: "Ideal for Highway & Family Travellers",
    summary:
      "Adds wheel alignment, suspension & underbody checks, AC cooling optimisation and full Kia GDS software updates for long-distance confidence.",
    items: [
      "Everything in My Convenience Essential",
      "Four-wheel alignment, balancing & tyre rotation",
      "Suspension, steering & underbody torque inspection",
      "AC refrigerant & dual/multi-row vent performance check",
      "Latest Kia ECU & infotainment software updates",
    ],
  },
  {
    slug: "corporate",
    name: "Corporate & Fleet Care",
    tag: "Ideal for Institutional & Diplomatic Fleets",
    summary:
      "Dedicated account management, predictable annual maintenance contracts and priority workshop scheduling for corporate, NGO and government fleets across Bangladesh.",
    items: [
      "Dedicated fleet service coordinator at Meghna Automobiles Ltd.",
      "Scheduled preventive maintenance tracking per vehicle",
      "Priority workshop bay & express turnaround",
      "Consolidated monthly billing & genuine parts guarantee",
      "Direct support from our Corporate Desk",
    ],
  },
];

const DEFAULT_BRAND_STORIES = [
  {
    slug: "fifa",
    placement: "our_movement" as const,
    year: "2026",
    eyebrow: "Global Partnership",
    title: "FIFA",
    summary:
      "Discover the global journey created through Kia’s partnership with FIFA and football fans around the world.",
    image: "/kia/brand-3.webp",
    ctaLabel: "Explore our lineup",
    ctaHref: "/vehicles",
    variant: "narrow" as const,
    paragraphs: [
      "As an Official Mobility Partner of FIFA through the FIFA World Cup 2026™, Kia unites football supporters worldwide through shared energy, youth programmes and electrified tournament mobility.",
    ],
  },
  {
    slug: "bangladesh-assembly",
    placement: "our_movement" as const,
    year: "2024",
    eyebrow: "Kia Bangladesh Milestone",
    title: "Assembled in Bangladesh",
    summary:
      "A landmark chapter for Kia Bangladesh: the Kia Seltos locally assembled for Dhaka avenues and cross-country highways.",
    image: "/vehicles/seltos/images/hero.webp",
    ctaLabel: "Explore Kia Seltos",
    ctaHref: "/vehicles/seltos",
    variant: "narrow" as const,
    paragraphs: [
      "In October 2024, Meghna Automobiles Ltd. celebrated a historic step forward with the local assembly of the Kia Seltos in Bangladesh.",
    ],
  },
  {
    slug: "moodscape",
    placement: "brand_stories" as const,
    year: null,
    eyebrow: "Visual Archive",
    title: "Kia Moodscape",
    summary:
      "Discover Kia’s curated visual archive, where design, colour, artwork, and lifestyle come together to inspire the brand’s creative vision.",
    image: "/kia/design-4.webp",
    ctaLabel: "Explore Opposites United",
    ctaHref: "/design",
    variant: "wide" as const,
    paragraphs: [
      "Kia Moodscape celebrates the textures, light and everyday moments that spark Kia's colour and material designers around the globe.",
    ],
  },
  {
    slug: "ev-day",
    placement: "brand_stories" as const,
    year: "2026",
    eyebrow: "Electrified Future · Plan S",
    title: "Kia EV & PBV Horizon",
    summary:
      "Presenting Kia’s electrified future — unveiling next-generation hybrids and modular all-electric PBVs led by the Kia PV5.",
    image: "/kia/vehicle-2.webp",
    ctaLabel: "Explore Kia PV5",
    ctaHref: "/vehicles/pv5",
    variant: "wide" as const,
    paragraphs: [
      "Kia's global EV Day roadmap accelerates electrification across every segment — uniting dedicated E-GMP EVs with the modular E-GMP.S Platform Beyond Vehicle (PBV) lineup.",
    ],
  },
];

async function seed() {
  const db = getDb();
  console.log("Seeding Kia Bangladesh PostgreSQL database...");

  // 1. Seed initial Super Admin user (idempotent)
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@kiabangladesh.com").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "KiaAdmin@2026!";
  const existingAdmin = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, adminEmail))
    .limit(1);

  if (existingAdmin.length === 0) {
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await db.insert(users).values({
      email: adminEmail,
      name: "Kia Bangladesh Admin",
      passwordHash,
      role: "super_admin",
      active: true,
    });
    console.log(`  ✓ Created Super Admin: ${adminEmail}`);
  } else {
    console.log(`  · Super Admin already exists: ${adminEmail}`);
  }

  // 2. Seed Site Settings singleton
  await db
    .insert(siteSettings)
    .values({
      id: "default",
      brand: KIA_BD.brand,
      distributor: KIA_BD.distributor,
      parentGroup: KIA_BD.parentGroup,
      establishedYear: KIA_BD.establishedYear,
      asiaAwardYear: KIA_BD.asiaAwardYear,
      warrantyHeadline: KIA_BD.warranty.headline,
      warrantyPrivateTerm: KIA_BD.warranty.privateTerm,
      warrantyCommercialTerm: KIA_BD.warranty.commercialTerm,
      specsDisclaimer:
        "Disclaimer: The product shown in the visual is for representation purposes only. Colour, features, and specifications of actual product may vary by market. Please check with your local Kia Bangladesh showroom for more details.",
      facebookUrl: KIA_BD.facebook,
      instagramUrl: "https://www.instagram.com/kia.worldwide/",
      youtubeUrl: "https://www.youtube.com/@KiaWorldwideOfficial",
      linkedinUrl: "https://www.linkedin.com/company/kia-worldwide/",
    })
    .onConflictDoNothing();
  console.log("  ✓ Seeded site_settings");

  // 3. Seed Vehicles & Trims
  for (let i = 0; i < VEHICLES.length; i++) {
    const v = VEHICLES[i];
    const existing = await db
      .select({ id: vehicles.id })
      .from(vehicles)
      .where(eq(vehicles.slug, v.slug))
      .limit(1);

    let vehicleId: number;
    if (existing.length === 0) {
      const [inserted] = await db
        .insert(vehicles)
        .values({
          slug: v.slug,
          name: v.name,
          category: v.category,
          status: "published",
          displayOrder: i,
          hasVideos: v.hasVideos !== false,
          showPrice: false,
          startingPriceBdt: null,
          tagline: v.tagline,
          metaDescription: v.metaDescription,
          heroAlt: v.heroAlt,
          specsDisclaimer: v.specs.disclaimer ?? null,
          content: {
            intro: v.intro,
            design: v.design,
            colours: v.colours,
            spotlight: v.spotlight,
            interior: v.interior,
            safety: v.safety,
            experience: v.experience,
            closing: v.closing,
          },
          mediaOverrides: {},
        })
        .returning({ id: vehicles.id });
      vehicleId = inserted.id;

      for (let t = 0; t < v.specs.trims.length; t++) {
        const trim = v.specs.trims[t];
        await db.insert(vehicleTrims).values({
          vehicleId,
          name: trim.name,
          sortOrder: t,
          priceBdt: null,
          summaryLength: trim.summary.length,
          summaryWidth: trim.summary.width,
          summaryHeight: trim.summary.height,
          specs: {
            highlights: trim.highlights,
            exteriorColors: trim.exteriorColors,
            interiorColors: trim.interiorColors,
            dimensions: trim.dimensions,
            powertrain: trim.powertrain,
            exterior: trim.exterior,
            interior: trim.interior,
            safety: trim.safety,
            convenience: trim.convenience,
            infotainment: trim.infotainment,
          },
        });
      }
      console.log(`  ✓ Seeded vehicle: ${v.name} (${v.specs.trims.length} trims)`);
    } else {
      console.log(`  · Vehicle already exists: ${v.name}`);
    }
  }

  // 4. Seed Hero Slides (only if table empty)
  const existingSlides = await db.select({ id: heroSlides.id }).from(heroSlides).limit(1);
  if (existingSlides.length === 0) {
    for (let i = 0; i < DEFAULT_HERO_SLIDES.length; i++) {
      await db.insert(heroSlides).values({
        ...DEFAULT_HERO_SLIDES[i],
        sortOrder: i,
        active: true,
      });
    }
    console.log(`  ✓ Seeded ${DEFAULT_HERO_SLIDES.length} hero slides`);
  }

  // 5. Seed Newsroom Articles
  for (let i = 0; i < NEWS_ARTICLES.length; i++) {
    const a = NEWS_ARTICLES[i];
    await db
      .insert(newsArticles)
      .values({
        slug: a.slug,
        title: a.title,
        dateLabel: a.date,
        category: a.category,
        image: a.image,
        excerpt: a.excerpt,
        body: [...a.body],
        featured: i === 0,
        status: "published",
        sortOrder: i,
      })
      .onConflictDoNothing();
  }
  console.log(`  ✓ Seeded ${NEWS_ARTICLES.length} news articles`);

  // 6. Seed Flagship Showroom (only if empty)
  const existingShowrooms = await db.select({ id: showrooms.id }).from(showrooms).limit(1);
  if (existingShowrooms.length === 0) {
    await db.insert(showrooms).values({
      name: "Kia Bangladesh — Tejgaon Flagship Showroom & Service Centre",
      type: "Showroom & Service Centre",
      address: KIA_BD.address,
      shortAddress: KIA_BD.shortAddress,
      phones: [...KIA_BD.phones],
      email: KIA_BD.email,
      mapUrl: KIA_BD.mapUrl,
      openingHours: "Saturday – Thursday, 10:00 AM – 7:00 PM",
      corporateContact: KIA_BD.corporateContact,
      isPrimary: true,
      sortOrder: 0,
    });
    console.log("  ✓ Seeded Tejgaon Flagship Showroom");
  }

  // 7. Seed Service Packages
  for (let i = 0; i < DEFAULT_SERVICE_PACKAGES.length; i++) {
    const p = DEFAULT_SERVICE_PACKAGES[i];
    await db
      .insert(servicePackages)
      .values({
        slug: p.slug,
        name: p.name,
        tag: p.tag,
        summary: p.summary,
        items: p.items,
        sortOrder: i,
        status: "published",
      })
      .onConflictDoNothing();
  }
  console.log(`  ✓ Seeded ${DEFAULT_SERVICE_PACKAGES.length} service packages`);

  // 8. Seed Brand Stories
  for (let i = 0; i < DEFAULT_BRAND_STORIES.length; i++) {
    const s = DEFAULT_BRAND_STORIES[i];
    await db
      .insert(brandStories)
      .values({
        ...s,
        sortOrder: i,
        status: "published",
      })
      .onConflictDoNothing();
  }
  console.log(`  ✓ Seeded ${DEFAULT_BRAND_STORIES.length} brand stories`);

  console.log("Seed completed successfully.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
