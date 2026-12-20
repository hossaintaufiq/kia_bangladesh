/*
 * Everything the public pages show, in one shape. `staticContent` is the content
 * built into the code; `fromCms` lays the CMS content over it. The built-in copy
 * is used only while the CMS cannot be reached.
 */
import { FOOTER_GROUPS, NAV, SOCIAL, type FooterGroup, type NavItem } from "@/lib/content";
import { KIA_BD, NEWS_ARTICLES, SHOWROOMS, type NewsArticle } from "@/data/kia-bd";
import { VEHICLES } from "@/data/vehicles";
import { vehicleAssets } from "@/data/vehicles/assets";
import { BROCHURES } from "@/data/vehicles/brochures";
import type { Vehicle } from "@/data/vehicles/types";
import { SLIDES } from "@/data/site/hero";
import { TILES, type Tile } from "@/data/site/home-design";
import { CARDS as BRAND_CARDS, type Card } from "@/data/site/home-brand";
import { ITEMS as HOME_INNOVATION } from "@/data/site/home-innovation";
import { CARDS as CTA_CARDS } from "@/data/site/home-cta";
import { BRAND_STORIES, MOVEMENT_CARDS, OUR_BRAND_STORIES, type StoryItem } from "@/data/site/brand";
import { DESIGN_PILLARS, HERITAGE, INNOVATION_PILLARS } from "@/data/site/discover";
import { PILLARS as DESIGN_PAGE_PILLARS, SIGNATURES } from "@/data/site/design";
import { PILLARS as TECHNOLOGY } from "@/data/site/innovation";
import { CARE_PILLARS, GENUINE_CARDS, PACKAGES } from "@/data/site/service";
import { TIME_SLOTS } from "@/data/site/booking";
import { PAGE_SEO } from "@/data/site/seo";

export type MediaSlot = "hero" | "closing" | "cabin" | "spotlight" | "nav";

export type SiteVehicle = Vehicle & {
  /** Pictures uploaded in the CMS that replace the built-in ones. */
  mediaOverrides?: Partial<Record<MediaSlot, string>>;
};

/** Shown for a new model that has no picture yet. */
const NO_PICTURE = "/kia/vehicle-background.webp";

/** True when the website ships with this model's photos and videos. */
export const hasBuiltInMedia = (slug: string) => VEHICLES.some((v) => v.slug === slug);

export const vehicleImage = (vehicle: { slug: string; mediaOverrides?: SiteVehicle["mediaOverrides"] }, slot: MediaSlot) =>
  vehicle.mediaOverrides?.[slot] ??
  (hasBuiltInMedia(vehicle.slug) ? vehicleAssets(vehicle.slug).image(slot) : (vehicle.mediaOverrides?.hero ?? NO_PICTURE));

const telHref = (phone?: string) => (phone ? `tel:${phone.replace(/[^+\d]/g, "")}` : "");

const staticCompany = {
  ...KIA_BD,
  phones: [...KIA_BD.phones] as string[],
};

export const staticContent = {
  vehicles: VEHICLES as readonly SiteVehicle[],
  news: NEWS_ARTICLES as readonly NewsArticle[],
  slides: SLIDES as readonly { image: string; video?: string; title: string; text: string; cta: string; href: string }[],
  showrooms: SHOWROOMS as readonly { id: string; city: string; label: string; title: string; address: string; mapUrl: string; embedUrl: string }[],
  packages: PACKAGES as readonly { id: string; name: string; tag: string; summary: string; items: string[] }[],
  brochures: BROCHURES as readonly string[],
  company: staticCompany as Omit<typeof staticCompany, "brand" | "distributor" | "parentGroup" | "warranty" | "address" | "shortAddress" | "email" | "mapUrl" | "facebook" | "primaryPhone" | "primaryPhoneHref" | "secondaryPhoneHref" | "corporateContact"> & {
    brand: string;
    distributor: string;
    parentGroup: string;
    address: string;
    shortAddress: string;
    email: string;
    mapUrl: string;
    facebook: string;
    corporateContact: string;
    primaryPhone: string;
    primaryPhoneHref: string;
    secondaryPhoneHref: string;
    warranty: { headline: string; privateTerm: string; commercialTerm: string };
  },
  designTiles: TILES as readonly Tile[],
  brandCards: BRAND_CARDS as readonly Card[],
  homeInnovation: HOME_INNOVATION as readonly (typeof HOME_INNOVATION)[number][],
  ctaCards: CTA_CARDS as readonly (typeof CTA_CARDS)[number][],
  ourBrand: OUR_BRAND_STORIES as Record<string, StoryItem>,
  movement: MOVEMENT_CARDS as readonly StoryItem[],
  stories: BRAND_STORIES as readonly (StoryItem & { variant?: string; delay?: number })[],
  heritage: HERITAGE as readonly (typeof HERITAGE)[number][],
  discoverDesign: DESIGN_PILLARS as readonly (typeof DESIGN_PILLARS)[number][],
  discoverInnovation: INNOVATION_PILLARS as readonly (typeof INNOVATION_PILLARS)[number][],
  designPillars: DESIGN_PAGE_PILLARS as readonly (typeof DESIGN_PAGE_PILLARS)[number][],
  signatures: SIGNATURES as readonly (typeof SIGNATURES)[number][],
  technology: TECHNOLOGY as readonly (typeof TECHNOLOGY)[number][],
  care: CARE_PILLARS as readonly (typeof CARE_PILLARS)[number][],
  genuine: GENUINE_CARDS as readonly (typeof GENUINE_CARDS)[number][],
  nav: NAV as readonly NavItem[],
  footerGroups: FOOTER_GROUPS as readonly FooterGroup[],
  social: SOCIAL,
  timeSlots: TIME_SLOTS as readonly string[],
  seo: PAGE_SEO,
};

export type SiteContent = typeof staticContent;

/* The answer of GET /api/public/site on the CMS. */
export type CmsSite = {
  vehicles: (Omit<SiteVehicle, "content" | "specs"> & {
    content: Omit<Vehicle, "slug" | "name" | "category" | "hasVideos" | "tagline" | "metaDescription" | "heroAlt" | "specs">;
    specsDisclaimer: string | null;
    trims: { name: string; summaryLength: string; summaryWidth: string; summaryHeight: string; specs: Record<string, unknown> }[];
  })[];
  news: (Omit<NewsArticle, "date"> & { dateLabel: string })[];
  heroSlides: { image: string; video: string | null; title: string; text: string; cta: string; href: string }[];
  showrooms: {
    id: number;
    city: string;
    label: string;
    name: string;
    address: string;
    shortAddress: string;
    phones: string[];
    email: string;
    mapUrl: string;
    embedUrl: string;
    corporateContact: string | null;
    isPrimary: boolean;
  }[];
  servicePackages: { slug: string; name: string; tag: string; summary: string; items: string[] }[];
  settings: Record<string, string>;
  collections: Record<string, unknown[]>;
  brochures: string[];
};

export function fromCms(cms: CmsSite): SiteContent {
  const s = cms.settings;
  const base = staticContent;
  // Pages need at least one entry, so an empty list shows the built-in one.
  const list = <T>(key: string, fallback: T): T => (cms.collections[key]?.length ? (cms.collections[key] as T) : fallback);
  const keyed = <T>(key: string, fallback: Record<string, T>): Record<string, T> => ({
    ...fallback,
    ...Object.fromEntries(((cms.collections[key] ?? []) as (T & { key: string })[]).map((item) => [item.key, item])),
  });

  const main = cms.showrooms.find((r) => r.isPrimary) ?? cms.showrooms[0];
  const phones = main?.phones.length ? main.phones : base.company.phones;
  const social = list("navigation.social-links", base.social);

  return {
    ...base,
    vehicles: !cms.vehicles.length ? base.vehicles : cms.vehicles.map(({ content, trims, specsDisclaimer, ...v }) => ({
      ...v,
      ...content,
      specs: {
        disclaimer: specsDisclaimer ?? undefined,
        trims: trims.map((t) => ({
          name: t.name,
          summary: { length: t.summaryLength, width: t.summaryWidth, height: t.summaryHeight },
          ...(t.specs as Omit<Vehicle["specs"]["trims"][number], "name" | "summary">),
        })),
      },
    })),
    news: cms.news.map(({ dateLabel, ...article }) => ({ ...article, date: dateLabel })),
    slides: cms.heroSlides.length ? cms.heroSlides.map((h) => ({ ...h, video: h.video ?? undefined })) : base.slides,
    showrooms: cms.showrooms.length ? cms.showrooms.map((r) => ({
          ...r,
          id: String(r.id),
          title: r.name,
          // Without an embed address, show the map of the written address.
          embedUrl: r.embedUrl || `https://www.google.com/maps?q=${encodeURIComponent(r.address)}&z=16&output=embed`,
        })) : base.showrooms,
    packages: cms.servicePackages.length ? cms.servicePackages.map(({ slug, ...p }) => ({ id: slug, ...p })) : base.packages,
    brochures: cms.brochures,
    company: {
      ...base.company,
      brand: s.brand ?? base.company.brand,
      distributor: s.distributor ?? base.company.distributor,
      parentGroup: s.parentGroup ?? base.company.parentGroup,
      address: main?.address ?? base.company.address,
      shortAddress: main?.shortAddress ?? base.company.shortAddress,
      email: main?.email || base.company.email,
      mapUrl: main?.mapUrl ?? base.company.mapUrl,
      corporateContact: main?.corporateContact ?? "",
      facebook: s.facebookUrl ?? base.company.facebook,
      phones,
      primaryPhone: phones[0] ?? "",
      primaryPhoneHref: telHref(phones[0]),
      secondaryPhoneHref: telHref(phones[1]),
      warranty: {
        headline: s.warrantyHeadline ?? base.company.warranty.headline,
        privateTerm: s.warrantyPrivateTerm ?? base.company.warranty.privateTerm,
        commercialTerm: s.warrantyCommercialTerm ?? base.company.warranty.commercialTerm,
      },
    },
    designTiles: list("home.design-tiles", base.designTiles),
    brandCards: list("home.brand-cards", base.brandCards),
    homeInnovation: list("home.innovation-highlights", base.homeInnovation),
    ctaCards: list("home.call-to-action-cards", base.ctaCards),
    ourBrand: keyed("brand.our-brand", base.ourBrand),
    movement: list("brand.our-movement", base.movement),
    stories: list("brand.brand-stories", base.stories),
    heritage: list("discover.heritage-timeline", base.heritage),
    discoverDesign: list("discover.design-pillars", base.discoverDesign),
    discoverInnovation: list("discover.innovation-pillars", base.discoverInnovation),
    designPillars: list("design.design-pillars", base.designPillars),
    signatures: list("design.signature-details", base.signatures),
    technology: list("innovation.technology-pillars", base.technology),
    care: list("service.promise-to-care", base.care),
    genuine: list("service.genuine-care", base.genuine),
    nav: list("navigation.header-menu", base.nav),
    footerGroups: list("navigation.footer-columns", base.footerGroups),
    social,
    timeSlots: (cms.collections["booking.test-drive-time-slots"] as { title: string }[] | undefined)?.map((t) => t.title) ?? base.timeSlots,
    seo: keyed("seo.pages", base.seo) as SiteContent["seo"],
  };
}
