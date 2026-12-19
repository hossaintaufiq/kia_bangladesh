// Verified Kia Bangladesh (Meghna Automobiles Ltd.) & Kia Worldwide content
// for the revamped site.

export const KIA_BD = {
  brand: "Kia Bangladesh",
  distributor: "Meghna Automobiles Ltd.",
  parentGroup: "Meghna Group",
  establishedYear: 1996,
  asiaAwardYear: 1999,
  address: "222, Tejgaon-Gulshan Link Road (Adjacent to BMW Showroom), Tejgaon, Dhaka-1208, Bangladesh",
  shortAddress: "222, Tejgaon-Gulshan Link Road, Tejgaon, Dhaka-1208",
  phones: ["+88 01319 887 711", "+88 01819 224 123"] as const,
  primaryPhone: "+88 01319 887 711",
  primaryPhoneHref: "tel:+8801319887711",
  secondaryPhoneHref: "tel:+8801819224123",
  email: "kiabd@mnubd.com",
  corporateContact: "Anisuzzaman Choudhury",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=222+Tejgaon+Gulshan+Link+Road+Dhaka+1208+Kia+Bangladesh",
  facebook: "https://www.facebook.com/kia.bangladesh",
  warranty: {
    headline: "3 Years / 100,000 km",
    privateTerm: "36 months from date of delivery to first owner (unlimited mileage for private use)",
    commercialTerm: "36 months or 100,000 km, whichever comes first (for commercial use)",
  },
} as const;

const mapEmbed = (query: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`;

export const SHOWROOMS = [
  {
    id: "dhaka",
    city: "Dhaka",
    label: "Flagship Showroom & Service Centre",
    title: "Kia Bangladesh — Tejgaon, Dhaka",
    address: KIA_BD.address,
    mapUrl: KIA_BD.mapUrl,
    embedUrl: mapEmbed("222 Tejgaon Gulshan Link Road, Dhaka 1208"),
  },
  {
    id: "chittagong",
    city: "Chittagong",
    label: "Showroom",
    title: "Kia Bangladesh — CDA Avenue, Chittagong",
    // TODO: confirm with Meghna Automobiles. Taken from a third-party listing.
    address: "La Reina, 55/B, CPDL Ayesha, 2 CDA Avenue, Chittagong, Bangladesh",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=La+Reina+CPDL+Ayesha+CDA+Avenue+Chittagong",
    embedUrl: mapEmbed("CPDL Ayesha, CDA Avenue, Chattogram"),
  },
] as const;

export type NewsArticle = {
  slug: string;
  title: string;
  date: string;
  category: "Bangladesh" | "Safety & Tech" | "Ownership Guides" | "Global";
  image: string;
  excerpt: string;
  body: string[];
};

export const NEWS_ARTICLES: readonly NewsArticle[] = [
  {
    slug: "kia-seltos-assembled-in-bangladesh",
    title: "Kia Seltos: Now Assembled in Bangladesh — Built for Every Road",
    date: "October 1, 2024",
    category: "Bangladesh",
    image: "/vehicles/seltos/images/hero.webp",
    excerpt:
      "A landmark step for Kia Bangladesh and Meghna Automobiles Ltd.: the Kia Seltos is now locally assembled to deliver global SUV engineering tailored for Bangladesh's roads.",
    body: [
      "Meghna Automobiles Ltd., the sole authorized distributor of Kia Corporation in Bangladesh since 1996, marks a major milestone with the local assembly of the Kia Seltos in Bangladesh.",
      "Engineered to balance confident ground clearance, refined suspension tuning and modern connected technology, the Seltos transitions seamlessly from busy Dhaka city avenues to coastal Chattogram highways and regional routes.",
      "Every locally assembled Seltos carries Kia's global build standards, comprehensive active safety suite and full 3-year authorized warranty backed by Kia Genuine Parts at the Tejgaon Service Centre.",
    ],
  },
  {
    slug: "kia-fifa-world-cup-2026-mobility-partner",
    title: "Kia & FIFA World Cup 2026: Inspiring Movement Across the Globe",
    date: "2026",
    category: "Global",
    image: "/kia/brand-3.webp",
    excerpt:
      "As an Official Mobility Partner of FIFA, Kia brings fans closer to the beautiful game with electrified SUVs, family MPVs and next-generation mobility experiences.",
    body: [
      "Building on a long-standing partnership with FIFA, Kia continues to champion the unifying power of football as an Official Mobility Partner for the FIFA World Cup 2026™.",
      "Across showrooms worldwide — including Kia Bangladesh — the partnership celebrates teamwork, forward momentum and sustainable innovation, spotlighting models such as the Carens Clavis, Sorento Hybrid, Sportage and the all-electric PV5.",
    ],
  },
  {
    slug: "why-buy-from-authorized-kia-dealer",
    title: "Why Buy from an Authorized Kia Dealer? A Guide by Kia Bangladesh",
    date: "August 25, 2024",
    category: "Bangladesh",
    image: "/kia/brand-background.webp",
    excerpt:
      "Factory-backed warranty protection, Kia Genuine Parts and certified diagnostic technicians protect your vehicle's safety and resale value.",
    body: [
      "Purchasing directly from Meghna Automobiles Ltd. — Kia's sole authorized distributor in Bangladesh — guarantees authentic factory specifications suited to local fuel, climate and road conditions.",
      "Authorized ownership unlocks the 3-year official Kia Warranty, Kia Promise to Care maintenance support, My Convenience service packages and 100% Kia Genuine Parts installed by Kia-trained technicians in Dhaka.",
    ],
  },
  {
    slug: "kia-commitment-to-safety-innovations",
    title: "Kia's Commitment to Safety: Inside Kia Drive Wise & Hi-Safety Architecture",
    date: "October 1, 2024",
    category: "Safety & Tech",
    image: "/vehicles/sorento/images/safety-1.webp",
    excerpt:
      "From six-to-ten airbag protection and high-strength steel structures to Level 2 ADAS, discover how Kia engineers calm confidence into every kilometre.",
    body: [
      "Across the Kia Bangladesh lineup — from Sonet and Seltos to Carens Clavis, Sportage and Sorento — passive and active safety systems work together seamlessly.",
      "Standard Electronic Stability Control (ESC), Vehicle Stability Management (VSM), Hill-Start Assist Control (HAC) and multi-airbag protection are joined on upper trims by Kia Drive Wise ADAS features including Forward Collision-Avoidance Assist, Blind-Spot View Monitor and 360° Surround View cameras.",
    ],
  },
  {
    slug: "kia-pv5-all-electric-pbv-era",
    title: "Kia PV5: Introducing Platform Beyond Vehicle Electric Mobility",
    date: "2026",
    category: "Global",
    image: "/vehicles/pv5/images/hero.webp",
    excerpt:
      "Built on the dedicated E-GMP.S electric architecture, the Kia PV5 combines a 399 mm low step-in flat floor, modular cabin layouts and up to 412 km WLTP range.",
    body: [
      "Representing Kia's bold Platform Beyond Vehicle (PBV) vision, the all-electric PV5 reimagines urban passenger and commercial mobility from the ground up.",
      "With dual wide sliding doors, 1,330 litres of luggage capacity behind the second row, 30-minute DC fast charging and 3.6 kW Vehicle-to-Load (V2L) power, the PV5 adapts effortlessly to family travel, executive shuttles and modern enterprise fleets.",
    ],
  },
  {
    slug: "long-distance-comfort-kia-family-travel",
    title: "How Kia Cars Deliver Ultimate Comfort for Long-Distance Travellers",
    date: "October 1, 2024",
    category: "Ownership Guides",
    image: "/vehicles/carens-clavis/images/cabin.webp",
    excerpt:
      "Ventilated seats, roof-flushed three-row air conditioning, quiet acoustic glass and Bose audio turn long inter-city journeys into restorative drives.",
    body: [
      "Highway drives across Bangladesh reward thoughtful cabin ergonomics. Models like the Carens, Carens Clavis and Sorento feature multi-row climate vents, reclining second-row captain seating, sunshade curtains and USB-C charging at every seat.",
      "Paired with Smart Cruise Control and dual panoramic displays, long-distance travel stays calm, connected and fatigue-free for both driver and passengers.",
    ],
  },
  {
    slug: "how-to-choose-the-right-kia-model",
    title: "How to Choose the Right Kia Model for Your Lifestyle in Bangladesh",
    date: "August 25, 2024",
    category: "Ownership Guides",
    image: "/vehicles/sportage/images/hero.webp",
    excerpt:
      "Comparing compact city SUVs, executive sedans, three-row MPVs and flagship hybrids across the Kia Bangladesh lineup.",
    body: [
      "For agile urban commuting in Dhaka, the Kia Sonet and Cerato offer compact footprints paired with modern safety and smartphone connectivity.",
      "Growing families looking for flexible three-row space gravitate toward the Carens and Carens Clavis, while drivers seeking bold SUV stature choose the locally assembled Seltos, the athletic Sportage or the flagship three-row Sorento.",
    ],
  },
  {
    slug: "essential-kia-maintenance-and-fuel-efficiency",
    title: "Essential Maintenance & Fuel Efficiency Tips by Kia Bangladesh",
    date: "August 25, 2024",
    category: "Ownership Guides",
    image: "/vehicles/sonet/images/hero.webp",
    excerpt:
      "Simple scheduled care habits — from genuine oil & filter intervals to proper tyre pressure — keep your Kia efficient and dependable year after year.",
    body: [
      "Routine maintenance at Kia Bangladesh's authorized Tejgaon workshop preserves engine efficiency, smooth transmission response and factory warranty coverage.",
      "Checking tyre pressures monthly via TPMS, using Eco Drive Mode in city congestion, keeping air filters clean in dusty seasons and scheduling periodic My Convenience inspections all maximize fuel economy and long-term reliability.",
    ],
  },
];
