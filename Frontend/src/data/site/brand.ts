import { KIA_BD } from "@/data/kia-bd";

export type StoryItem = {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
  paragraphs: string[];
};

export const OUR_BRAND_STORIES: Record<"logo" | "who" | "heritage", StoryItem> = {
  logo: {
    id: "logo",
    eyebrow: "Brand Elements",
    title: "Brand Logo Story",
    summary:
      "The Kia logo has evolved with time. Through it, Kia conveys a brand philosophy and a vision of future mobility centered on people.",
    image: "/kia/design-1.webp",
    ctaLabel: "Explore Opposites United Design",
    ctaHref: "/discover-kia#design",
    paragraphs: [
      "Reimagined in 2021, Kia's signature wordmark is drawn in a single unbroken rhythmic stroke — symbolizing symmetry, rhythm and rising ambition.",
      "Its rising diagonal lines embody Kia's commitment to inspire customers through bold design, intuitive technology and electrified mobility, connecting Kia's heritage since 1944 with the future of movement in Bangladesh and around the world.",
    ],
  },
  who: {
    id: "who",
    eyebrow: "Brand Identity · Kia Bangladesh",
    title: "Who We Are",
    summary:
      "The power of movement to unlock new ideas and endless possibilities. Represented exclusively in Bangladesh by Meghna Automobiles Ltd. since 1996.",
    image: "/kia/brand-1.webp",
    ctaLabel: "Visit Our Dhaka Flagship Showroom",
    ctaHref: "/showroom",
    paragraphs: [
      "Movement has always been at the heart of human progress. At Kia, we believe movement inspires ideas — giving people the time and space to think, connect and create.",
      `In Bangladesh, ${KIA_BD.distributor} (${KIA_BD.parentGroup}) has served as Kia Corporation's sole authorized distributor since ${KIA_BD.establishedYear}, earning recognition as Best Distributor of the Year in the Asia Region in ${KIA_BD.asiaAwardYear}.`,
      "From the locally assembled Kia Seltos and Bangladesh's beloved Sportage to Carens Clavis, Sorento Hybrid and the all-electric PV5, every vehicle is backed by our Tejgaon showroom, 3-Year / 100,000 km warranty and Kia Promise to Care service.",
    ],
  },
  heritage: {
    id: "heritage",
    eyebrow: "1944 – 2026",
    title: "Brand Heritage",
    summary:
      "Explore Kia’s heritage archive capturing the brand’s journey and legacy, where past challenges and future movements come together.",
    image: "/kia/brand-2.webp",
    ctaLabel: "Explore Interactive Timeline",
    ctaHref: "/discover-kia#heritage",
    paragraphs: [
      "Founded in 1944 in South Korea as Kyungsung Precision Industry, Kia began by building precision bicycles before pioneering Korea's first domestic vehicles.",
      "Over eight decades of perseverance and bold reinvention — including three decades of authorized partnership with Meghna Automobiles Ltd. in Bangladesh and the 2024 local assembly of the Kia Seltos — Kia continues to turn challenge into forward movement.",
    ],
  },
};

export const MOVEMENT_CARDS: readonly StoryItem[] = [
  {
    id: "fifa",
    eyebrow: "Global Partnership",
    title: "FIFA",
    summary:
      "Discover the global journey created through Kia’s partnership with FIFA and football fans around the world.",
    image: "/kia/brand-3.webp",
    ctaLabel: "Explore Our Lineup",
    ctaHref: "/vehicles",
    paragraphs: [
      "As an Official Mobility Partner of FIFA through the FIFA World Cup 2026™, Kia unites football supporters worldwide through shared energy, youth programmes and electrified tournament mobility.",
      "Across Bangladesh — where football inspires every generation — our showroom celebrates that same spirit of ambition and teamwork.",
    ],
  },
  {
    id: "bangladesh-assembly",
    eyebrow: "Kia Bangladesh Milestone",
    title: "Assembled in Bangladesh",
    summary:
      "A landmark chapter for Kia Bangladesh: the Kia Seltos locally assembled for Dhaka avenues and cross-country highways.",
    image: "/vehicles/seltos/images/hero.webp",
    ctaLabel: "Explore Kia Seltos",
    ctaHref: "/vehicles/seltos",
    paragraphs: [
      "In October 2024, Meghna Automobiles Ltd. celebrated a historic step forward with the local assembly of the Kia Seltos in Bangladesh.",
      "Combining Kia's global engineering standards with ground clearance, cabin cooling and active safety tailored for local roads, the locally assembled Seltos reflects Kia's long-term commitment to Bangladesh.",
    ],
  },
  {
    id: "opposites-united",
    eyebrow: "Design Movement",
    title: "Opposites United",
    summary:
      "Experience bold contrasts shaped into Star-Map lighting, architectural silhouettes and serene cabins.",
    image: "/kia/design-2.webp",
    ctaLabel: "Explore Design",
    ctaHref: "/discover-kia#design",
    paragraphs: [
      "Opposites United draws creative tension from five foundational pillars: Bold for Nature, Joy for Reason, Power to Progress, Technology for Life and Tension for Serenity.",
      "Each vehicle in the Kia Bangladesh showroom expresses these principles through distinctive proportions and thoughtful sustainable materials.",
    ],
  },
  {
    id: "social-impact",
    eyebrow: "Sustainability · Plan S",
    title: "Social Impact",
    summary:
      "Driving Kia’s movement for a better society through sustainable action, bio-materials and zero-emission change.",
    image: "/kia/innovation-3.webp",
    ctaLabel: "Explore Innovation",
    ctaHref: "/discover-kia#innovation",
    paragraphs: [
      "Guided by Kia's Plan S sustainability vision, Kia is expanding recycled and bio-based cabin materials, ocean-plastic recovery initiatives and dedicated electric mobility.",
      "With models like Sorento Hybrid and the all-electric PV5, sustainable movement is becoming practical for everyday families and fleets.",
    ],
  },
  {
    id: "awards",
    eyebrow: "Global & Regional Recognition",
    title: "Awards",
    summary:
      "Discover Kia’s innovation and competitiveness, proven through major global automotive awards and Asia Region honours.",
    image: "/vehicles/sorento/images/hero.webp",
    ctaLabel: "Compare Kia Models",
    ctaHref: "/vehicles#compare",
    paragraphs: [
      "Kia vehicles consistently earn World Car of the Year, Red Dot Design and iF Design accolades for pioneering engineering and design excellence.",
      `Locally, ${KIA_BD.distributor} was honoured as Best Distributor of the Year in the Asia Region by Kia Motors in ${KIA_BD.asiaAwardYear}.`,
    ],
  },
];

export const BRAND_STORIES: readonly (StoryItem & { variant: "wide" | "narrow"; delay: number })[] = [
  {
    id: "moodscape",
    variant: "wide",
    delay: 0.15,
    eyebrow: "Visual Archive",
    title: "Kia Moodscape",
    summary:
      "Discover Kia’s curated visual archive, where design, colour, artwork, and lifestyle come together to inspire the brand’s creative vision.",
    image: "/kia/design-4.webp",
    ctaLabel: "Explore Opposites United",
    ctaHref: "/design",
    paragraphs: [
      "Kia Moodscape celebrates the textures, light and everyday moments that spark Kia's colour and material designers around the globe.",
      "From architectural minimalism to natural mineral tones like Frost Blue, Gravity Grey and Pewter Olive, every shade is chosen to bring quiet beauty to motion.",
    ],
  },
  {
    id: "ombc",
    variant: "narrow",
    delay: 0.3,
    eyebrow: "FIFA World Cup 2026™",
    title: "FIFA Official Match Ball Carrier",
    summary:
      "Discover the OMBC program that opens the first moment of the World Cup, where young dreamers step onto a global stage.",
    image: "/kia/brand-3.webp",
    ctaLabel: "Explore Kia Newsroom",
    ctaHref: "/newsroom",
    paragraphs: [
      "Through the Official Match Ball Carrier programme, Kia gives young football enthusiasts the once-in-a-lifetime opportunity to carry the official match ball onto the pitch before kickoff.",
      "It embodies Kia's belief that inspiring the next generation begins with unforgettable moments of movement.",
    ],
  },
  {
    id: "meghna-dhaka",
    variant: "narrow",
    delay: 0.45,
    eyebrow: "Kia Bangladesh · Since 1996",
    title: "Meghna Automobiles Ltd.",
    summary:
      "Three decades of turning vehicles into lifestyle spaces at our flagship Tejgaon showroom and authorized service centre in Dhaka.",
    image: "/vehicles/sportage/images/closing.webp",
    ctaLabel: "Visit Tejgaon Showroom",
    ctaHref: "/showroom",
    paragraphs: [
      `Located at ${KIA_BD.address}, Kia Bangladesh's flagship showroom brings together vehicle consultation, test drives, corporate fleet solutions and Kia Promise to Care servicing under one roof.`,
      "Backed by Meghna Group since 1996, every customer enjoys genuine Kia parts and a 3-Year / 100,000 km authorized warranty.",
    ],
  },
  {
    id: "ev-day",
    variant: "wide",
    delay: 0.6,
    eyebrow: "Electrified Future · Plan S",
    title: "Kia EV & PBV Horizon",
    summary:
      "Presenting Kia’s electrified future — unveiling next-generation hybrids and modular all-electric PBVs led by the Kia PV5.",
    image: "/kia/vehicle-2.webp",
    ctaLabel: "Explore Kia PV5",
    ctaHref: "/vehicles/pv5",
    paragraphs: [
      "Kia's global EV Day roadmap accelerates electrification across every segment — uniting dedicated E-GMP EVs with the modular E-GMP.S Platform Beyond Vehicle (PBV) lineup.",
      "Explore the all-electric Kia PV5 Passenger right here on Kia Bangladesh with up to 412 km WLTP range, 399 mm low step-in access and flexible lounge seating.",
    ],
  },
];
