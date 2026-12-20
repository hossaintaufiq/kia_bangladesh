import { VEHICLES } from "@/data/vehicles";
import { KIA_BD, NEWS_ARTICLES } from "@/data/kia-bd";

/*
 * The admin panel has no backend yet. Its screens call adminFetch(), which
 * answers reads with the site's own content and refuses writes. Connect a real
 * API by replacing adminFetch with fetch.
 */

const DEFAULT_HERO_SLIDES = [
  {
    image: "/kia/vehicle-2.webp",
    video: "/kia-video/hero-slide-1.mp4",
    title: "A new era of electric",
    text: "From agile urban SUVs and hybrids to the all-electric PV5, one lineup for every kind of journey in Bangladesh.",
    cta: "Explore the Lineup",
    href: "/vehicles",
  },
  {
    image: "/kia/brand-background.webp",
    video: "/kia-video/main-feature-ev-lineup.mp4",
    title: "Movement that inspires",
    text: "The power of movement to unlock new ideas and endless possibilities — Kia Bangladesh since 1996.",
    cta: "Who We Are",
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


const vehicles = VEHICLES.map((v, i) => ({
  id: i + 1,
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
  trims: v.specs.trims.map(({ name, summary, ...specs }, t) => ({
    id: (i + 1) * 100 + t,
    name,
    priceBdt: null,
    summaryLength: summary.length,
    summaryWidth: summary.width,
    summaryHeight: summary.height,
    specs,
  })),
}));

const data: Record<string, unknown> = {
  overview: {
    stats: {
      vehicles: vehicles.length,
      trims: vehicles.reduce((n, v) => n + v.trims.length, 0),
      news: NEWS_ARTICLES.length,
      newTestDrives: 0,
      newServices: 0,
      newInquiries: 0,
    },
  },
  vehicles: { vehicles },
  leads: { testDrives: [], services: [], inquiries: [] },
  news: {
    articles: NEWS_ARTICLES.map((a, i) => ({
      id: i + 1,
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
    })),
  },
  content: {
    heroSlides: DEFAULT_HERO_SLIDES.map((s, i) => ({ ...s, id: i + 1, sortOrder: i, active: true })),
    showrooms: [
      {
        id: 1,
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
      },
    ],
    servicePackages: DEFAULT_SERVICE_PACKAGES.map((p, i) => ({ ...p, id: i + 1, status: "published" })),
    settings: {
      brand: KIA_BD.brand,
      distributor: KIA_BD.distributor,
      parentGroup: KIA_BD.parentGroup,
      warrantyHeadline: KIA_BD.warranty.headline,
      warrantyPrivateTerm: KIA_BD.warranty.privateTerm,
      warrantyCommercialTerm: KIA_BD.warranty.commercialTerm,
      specsDisclaimer: VEHICLES[0].specs.disclaimer ?? "",
      facebookUrl: KIA_BD.facebook,
      instagramUrl: "https://www.instagram.com/kia.worldwide/",
      youtubeUrl: "https://www.youtube.com/@KiaWorldwideOfficial",
      linkedinUrl: "https://www.linkedin.com/company/kia-worldwide/",
    },
  },
  users: { users: [] },
};

export async function adminFetch(url: string, init?: RequestInit): Promise<Response> {
  if (init?.method && init.method !== "GET") {
    return Response.json({ error: "No backend yet — changes are not saved." }, { status: 501 });
  }
  const section = url.split("?")[0].split("/").pop()!;
  // A copy, so editing on screen never changes the shared content.
  return Response.json(data[section] ?? {});
}
