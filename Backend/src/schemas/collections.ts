/*
 * The page lists edited in the CMS, one zod schema each. `layout` fields keep the
 * design intact: they are not shown in the editor and a new entry copies them
 * from the entry before it.
 */
import { z } from "zod";
import { lines, link, media, optionalText, slug, text } from "./fields.js";

const short = text(200);
const long = text(3000);

const layout = { className: z.string().max(300).optional(), sizes: z.string().max(200).optional() };
export const LAYOUT_FIELDS = ["className", "sizes", "variant", "delay"];

const card = z.object({ title: short, href: link, text: optionalText(600), image: media, ...layout });
const story = z.object({
  id: slug.optional(),
  variant: z.string().max(40).optional(),
  delay: z.number().min(0).max(10).optional(),
  eyebrow: optionalText(120),
  title: short,
  summary: long,
  image: media,
  ctaLabel: optionalText(60),
  ctaHref: z.union([z.literal(""), link]),
  paragraphs: lines,
});
const titled = z.object({ title: short, text: long });
const pillar = titled.extend({ image: media });
const navLink = z.object({ label: text(60), href: link, external: z.boolean().optional() });

type List = { section: string; sectionLabel: string; intro: string; name: string; fixed?: boolean; schema: z.ZodObject };

const page = (section: string, sectionLabel: string, intro: string) => (name: string, schema: z.ZodObject, fixed = false) => ({
  section,
  sectionLabel,
  intro,
  name,
  schema,
  fixed,
});

const home = page("home", "Home Page", "Sections below the home page slideshow. The slideshow is under Site Content & Settings.");
const brand = page("brand", "Brand Page", "Brand stories and movement cards.");
const discover = page("discover", "Discover Kia", "Heritage timeline, design and innovation highlights.");
const design = page("design", "Design Page", "Design philosophy and signature details.");
const innovation = page("innovation", "Innovation Page", "Technology sections.");
const service = page("service", "Service Page", "Service promises and genuine care cards. Packages are under Site Content & Settings.");
const navigation = page("navigation", "Menus & Footer", "Header menu, footer columns and social links.");
const booking = page("booking", "Booking Options", "Times offered on the test drive form.");
const seo = page("seo", "Page Titles & SEO", "What search engines and browser tabs show for each page.");

/* In the order they appear in the admin menu. Keys match prisma/seed-data.json. */
export const COLLECTIONS: Record<string, List> = {
  "home.design-tiles": home("Design tiles", card.omit({ text: true })),
  "home.brand-cards": home("Brand cards", card),
  "home.innovation-highlights": home("Innovation highlights", card),
  "home.call-to-action-cards": home("Call-to-action cards", z.object({ title: short, cta: text(60), href: link, image: media })),
  "brand.our-brand": brand("Our brand", story.extend({ key: slug.optional() }), true),
  "brand.our-movement": brand("Our movement", story),
  "brand.brand-stories": brand("Brand stories", story),
  "discover.heritage-timeline": discover("Heritage timeline", pillar.extend({ year: text(20), eyebrow: optionalText(120) })),
  "discover.design-pillars": discover("Design pillars", pillar.extend({ number: text(10) })),
  "discover.innovation-pillars": discover("Innovation pillars", pillar),
  "design.design-pillars": design("Design pillars", titled.extend({ number: text(10) })),
  "design.signature-details": design("Signature details", pillar),
  "innovation.technology-pillars": innovation(
    "Technology pillars",
    pillar.extend({ id: slug.optional(), eyebrow: optionalText(120), highlights: lines }),
  ),
  "service.promise-to-care": service("Promise to care", pillar.extend({ letter: text(2), subtitle: optionalText(200), highlights: lines })),
  "service.genuine-care": service("Genuine care", titled.extend({ step: text(10) })),
  "navigation.header-menu": navigation("Header menu", navLink),
  "navigation.footer-columns": navigation("Footer columns", z.object({ title: text(60), links: z.array(navLink).max(20) })),
  "navigation.social-links": navigation("Social links", navLink),
  "booking.test-drive-time-slots": booking("Test drive time slots", z.object({ title: text(60) })),
  "seo.pages": seo("Pages", z.object({ key: z.string().max(40).optional(), title: text(120), description: text(400) }), true),
};
