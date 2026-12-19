"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { KIA_EASE } from "@/components/MotionPrimitives";
import { KIA_BD } from "@/data/kia-bd";

type StoryItem = {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
  paragraphs: string[];
};

const OUR_BRAND_STORIES: Record<"logo" | "who" | "heritage", StoryItem> = {
  logo: {
    id: "logo",
    eyebrow: "Brand Elements",
    title: "Brand Logo Story",
    summary:
      "The Kia logo has evolved with time. Through it, Kia conveys a brand philosophy and a vision of future mobility centered on people.",
    image: "/kia/design-1.webp",
    ctaLabel: "Explore Opposites United design",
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
    ctaLabel: "Visit our Dhaka flagship showroom",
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
    ctaLabel: "Explore interactive timeline",
    ctaHref: "/discover-kia#heritage",
    paragraphs: [
      "Founded in 1944 in South Korea as Kyungsung Precision Industry, Kia began by building precision bicycles before pioneering Korea's first domestic vehicles.",
      "Over eight decades of perseverance and bold reinvention — including three decades of authorized partnership with Meghna Automobiles Ltd. in Bangladesh and the 2024 local assembly of the Kia Seltos — Kia continues to turn challenge into forward movement.",
    ],
  },
};

const MOVEMENT_CARDS: readonly StoryItem[] = [
  {
    id: "fifa",
    eyebrow: "Global Partnership",
    title: "FIFA",
    summary:
      "Discover the global journey created through Kia’s partnership with FIFA and football fans around the world.",
    image: "/kia/brand-3.webp",
    ctaLabel: "Explore our lineup",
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
    ctaLabel: "Compare Kia models",
    ctaHref: "/vehicles#compare",
    paragraphs: [
      "Kia vehicles consistently earn World Car of the Year, Red Dot Design and iF Design accolades for pioneering engineering and design excellence.",
      `Locally, ${KIA_BD.distributor} was honoured as Best Distributor of the Year in the Asia Region by Kia Motors in ${KIA_BD.asiaAwardYear}.`,
    ],
  },
];

const BRAND_STORIES: readonly (StoryItem & { variant: "wide" | "narrow"; delay: number })[] = [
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

export default function BrandExperience() {
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);
  const [showTopBtn, setShowTopBtn] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.02, 1.1]);
  const heroY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "12%"]);

  // Show subtle scroll-to-top button once user scrolls down
  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 560);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll & handle Escape when story reader modal is open
  useEffect(() => {
    if (!activeStory) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveStory(null);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [activeStory]);

  const maxSlide = MOVEMENT_CARDS.length - 3; // 5 cards, 3 full visible + peeking card -> indices 0..2

  return (
    <main className="bg-stone text-midnight">
      {/* 1. HERO BANNER — Full-bleed photo fading seamlessly into bg-stone canvas */}
      <section
        ref={heroRef}
        className="relative flex min-h-[76svh] items-start overflow-hidden bg-midnight md:min-h-[84svh]"
      >
        <motion.div
          style={{ scale: heroScale, y: heroY }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src="/kia/brand-background.webp"
            alt="Kia Brand — Movement that Inspires"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>

        {/* Subtle top scrim so fixed white Kia Bangladesh navbar stays crisp */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-midnight/70 via-midnight/30 to-transparent"
        />
        {/* Exact Kia Worldwide bottom fade into the light stone canvas */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-[linear-gradient(180deg,transparent_0%,#eef0f1_100%)]"
        />

        <div className="relative mx-auto w-full max-w-[1440px] px-6 pt-36 md:px-14 md:pt-44 lg:px-20">
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: KIA_EASE }}
            className="text-[clamp(3.2rem,7vw,6.2rem)] font-light leading-[1.02] tracking-[-0.03em] text-white drop-shadow-[0_2px_20px_rgba(5,20,31,0.35)]"
          >
            Brand
          </motion.h1>
        </div>
      </section>

      {/* 2. OUR BRAND — Overlapping Elevated White Rounded Container (Staggered Asymmetric Grid) */}
      <section
        id="who-we-are"
        className="relative z-20 mx-auto -mt-24 max-w-[1440px] px-4 sm:px-6 md:-mt-32 md:px-10 lg:px-14"
      >
        <div className="rounded-[24px] bg-white px-6 py-16 shadow-[0_12px_40px_rgba(5,20,31,0.04)] sm:px-10 md:rounded-[32px] md:px-14 md:py-24 lg:px-20 lg:py-28">
          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: KIA_EASE }}
            className="text-[clamp(1.9rem,3vw,2.75rem)] font-light tracking-[-0.02em] text-midnight"
          >
            Our Brand
          </motion.h2>

          {/* Desktop: staggered asymmetric 2-col (Left col offset downward, Right col 2 stacked)
              Mobile: Who We Are appears first, then Brand Logo Story, then Brand Heritage */}
          <div className="mt-12 grid gap-y-16 lg:mt-16 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
            {/* Left Column (Desktop): Brand Logo Story — vertically offset downward */}
            <motion.article
              initial={reduce ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.8, delay: 0.15, ease: KIA_EASE }}
              className="order-2 lg:order-1 lg:col-span-5 lg:col-start-2 lg:mt-32"
            >
              <button
                type="button"
                onClick={() => setActiveStory(OUR_BRAND_STORIES.logo)}
                className="group block w-full text-left"
              >
                <figure className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-midnight">
                  {/* Subtle geometric light arcs + Kia mark, scaling 1.09x on hover */}
                  <div className="absolute inset-0 transition-transform duration-700 ease-premium group-hover:scale-[1.09]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.16),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(234,0,41,0.14),transparent_50%)]" />
                    <svg
                      viewBox="0 0 600 600"
                      fill="none"
                      className="h-full w-full opacity-35"
                      aria-hidden
                    >
                      <circle
                        cx="300"
                        cy="300"
                        r="220"
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="1"
                      />
                      <circle
                        cx="300"
                        cy="300"
                        r="145"
                        stroke="rgba(255,255,255,0.16)"
                        strokeWidth="1"
                      />
                      <path
                        d="M70 430 Q300 220 530 170"
                        stroke="rgba(255,255,255,0.3)"
                        strokeWidth="1.2"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center p-16">
                      <Image
                        src="/brand/kia-logo.png"
                        alt="Kia Brand Logo"
                        width={260}
                        height={68}
                        className="h-auto w-48 brightness-0 invert md:w-56"
                      />
                    </div>
                  </div>
                </figure>
                <h3 className="mt-6 text-2xl font-normal tracking-tight text-midnight group-hover:underline">
                  {OUR_BRAND_STORIES.logo.title}
                </h3>
                <p className="mt-2.5 text-[15px] font-light leading-relaxed text-ash">
                  {OUR_BRAND_STORIES.logo.summary}
                </p>
              </button>
            </motion.article>

            {/* Right Column (Desktop): Who We Are (Top) + Brand Heritage (Bottom) */}
            <div className="order-1 space-y-16 lg:order-2 lg:col-span-5 lg:col-start-8 lg:space-y-24">
              <motion.article
                initial={reduce ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.8, delay: 0.08, ease: KIA_EASE }}
              >
                <button
                  type="button"
                  onClick={() => setActiveStory(OUR_BRAND_STORIES.who)}
                  className="group block w-full text-left"
                >
                  <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-midnight">
                    <Image
                      src={OUR_BRAND_STORIES.who.image}
                      alt={OUR_BRAND_STORIES.who.title}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.09]"
                    />
                  </figure>
                  <h3 className="mt-6 text-2xl font-normal tracking-tight text-midnight group-hover:underline">
                    {OUR_BRAND_STORIES.who.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] font-light leading-relaxed text-ash">
                    {OUR_BRAND_STORIES.who.summary}
                  </p>
                </button>
              </motion.article>

              <motion.article
                id="heritage"
                initial={reduce ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.8, delay: 0.16, ease: KIA_EASE }}
              >
                <button
                  type="button"
                  onClick={() => setActiveStory(OUR_BRAND_STORIES.heritage)}
                  className="group block w-full text-left"
                >
                  <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-midnight">
                    <Image
                      src={OUR_BRAND_STORIES.heritage.image}
                      alt={OUR_BRAND_STORIES.heritage.title}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.09]"
                    />
                  </figure>
                  <h3 className="mt-6 text-2xl font-normal tracking-tight text-midnight group-hover:underline">
                    {OUR_BRAND_STORIES.heritage.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] font-light leading-relaxed text-ash">
                    {OUR_BRAND_STORIES.heritage.summary}
                  </p>
                </button>
              </motion.article>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR MOVEMENT — Transparent on Stone Canvas, Horizontal Bleed Portrait Carousel */}
      <section id="fifa" className="overflow-hidden py-24 md:py-32 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1, ease: KIA_EASE }}
            className="text-[clamp(1.9rem,3vw,2.75rem)] font-light tracking-[-0.02em] text-midnight"
          >
            Our Movement
          </motion.h2>
        </div>

        {/* Horizontal Carousel Container with Edge Circular Chevron Buttons */}
        <div className="relative mx-auto mt-10 max-w-[1440px] px-6 md:mt-14 md:px-14 lg:px-20">
          {/* Desktop Previous Button (hides at index 0) */}
          {slideIndex > 0 && (
            <button
              type="button"
              onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/75 lg:flex"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
                aria-hidden
              >
                <path
                  d="M12.5 5L7.5 10L12.5 15"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}

          {/* Desktop Next Button (hides at maxSlide) */}
          {slideIndex < maxSlide && (
            <button
              type="button"
              onClick={() => setSlideIndex((i) => Math.min(maxSlide, i + 1))}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-black/75 lg:flex"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5"
                aria-hidden
              >
                <path
                  d="M7.5 5L12.5 10L7.5 15"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}

          {/* Mobile: native horizontal scroll snap; Desktop: smooth translate3d track */}
          <div className="overflow-x-auto pb-2 lg:overflow-visible lg:pb-0">
            <ul
              className="flex gap-5 transition-transform duration-500 ease-premium lg:gap-6"
              style={{
                transform: `translate3d(-${slideIndex * 31.5}%, 0, 0)`,
              }}
            >
              {MOVEMENT_CARDS.map((card, idx) => (
                <motion.li
                  key={card.id}
                  initial={reduce ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.12, // Exact 0ms, 120ms, 240ms, 360ms, 480ms stagger
                    ease: KIA_EASE,
                  }}
                  className="w-[82vw] shrink-0 sm:w-[46vw] lg:w-[29.5%]"
                >
                  <button
                    type="button"
                    onClick={() => setActiveStory(card)}
                    className="group relative block aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-midnight text-left text-white"
                  >
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(min-width: 1024px) 30vw, 82vw"
                      className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.09]"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/25 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-7 md:p-8">
                      <h3 className="text-2xl font-normal tracking-tight md:text-[1.7rem]">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm font-light leading-relaxed text-white/85 md:text-[15px]">
                        {card.summary}
                      </p>
                    </div>
                  </button>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. BRAND STORIES — White Rounded Bento Card Bridging Seamlessly into Dark Midnight Footer */}
      <section className="relative pb-20 md:pb-28">
        {/* Bottom dark backing that blends cleanly into the global midnight Footer */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-midnight"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-14">
          <div className="rounded-[24px] bg-white px-6 py-16 shadow-[0_18px_50px_rgba(5,20,31,0.08)] sm:px-10 md:rounded-[32px] md:px-14 md:py-24 lg:px-20 lg:py-28">
            <motion.h2
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: 0.1, ease: KIA_EASE }}
              className="text-[clamp(1.9rem,3vw,2.75rem)] font-light tracking-[-0.02em] text-midnight"
            >
              Brand Stories
            </motion.h2>

            {/* 2-Row Asymmetric 12-Col Bento Grid (8+4 on Row 1, 4+8 on Row 2) */}
            <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-10">
              {BRAND_STORIES.map((story) => {
                const isWide = story.variant === "wide";
                return (
                  <motion.article
                    key={story.id}
                    initial={reduce ? false : { opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.75,
                      delay: story.delay,
                      ease: KIA_EASE,
                    }}
                    className={isWide ? "lg:col-span-8" : "lg:col-span-4"}
                  >
                    {isWide ? (
                      /* Wide Dark Image-Overlay Bento Card */
                      <button
                        type="button"
                        onClick={() => setActiveStory(story)}
                        className="group relative block aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-midnight text-left text-white lg:aspect-auto lg:h-full lg:min-h-[430px]"
                      >
                        <Image
                          src={story.image}
                          alt={story.title}
                          fill
                          sizes="(min-width: 1024px) 62vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.09]"
                        />
                        <div
                          aria-hidden
                          className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/25 to-transparent"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-7 md:p-10">
                          <motion.h3
                            initial={reduce ? false : { opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                              duration: 0.65,
                              delay: story.delay + 0.12,
                              ease: KIA_EASE,
                            }}
                            className="text-2xl font-normal tracking-tight md:text-3xl"
                          >
                            {story.title}
                          </motion.h3>
                          <motion.p
                            initial={reduce ? false : { opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                              duration: 0.65,
                              delay: story.delay + 0.22,
                              ease: KIA_EASE,
                            }}
                            className="mt-2.5 max-w-xl text-sm font-light leading-relaxed text-white/85 md:text-[15px]"
                          >
                            {story.summary}
                          </motion.p>
                        </div>
                      </button>
                    ) : (
                      /* Narrow Light Bento Card (Image Top, Text Below) */
                      <button
                        type="button"
                        onClick={() => setActiveStory(story)}
                        className="group flex h-full w-full flex-col text-left"
                      >
                        <figure className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-midnight lg:aspect-[5/4]">
                          <Image
                            src={story.image}
                            alt={story.title}
                            fill
                            sizes="(min-width: 1024px) 30vw, 100vw"
                            className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.09]"
                          />
                        </figure>
                        <h3 className="mt-5 text-2xl font-normal tracking-tight text-midnight group-hover:underline">
                          {story.title}
                        </h3>
                        <p className="mt-2 text-[15px] font-light leading-relaxed text-ash">
                          {story.summary}
                        </p>
                      </button>
                    )}
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Story Reader Modal */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            key="brand-story-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="brand-story-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveStory(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-midnight/75 p-4 backdrop-blur-sm md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.45, ease: KIA_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[24px] bg-white text-midnight shadow-2xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-midnight">
                <Image
                  src={activeStory.image}
                  alt={activeStory.title}
                  fill
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveStory(null)}
                  aria-label="Close story"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-midnight/80 text-xl text-white backdrop-blur transition-colors hover:bg-midnight"
                >
                  ×
                </button>
              </div>
              <div className="p-8 md:p-12">
                <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
                  {activeStory.eyebrow}
                </p>
                <h2
                  id="brand-story-title"
                  className="mt-3 text-3xl font-light leading-tight tracking-tight md:text-4xl"
                >
                  {activeStory.title}
                </h2>
                <div className="mt-6 space-y-4 text-base font-light leading-relaxed text-midnight/85 md:text-lg">
                  {activeStory.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <div className="mt-10 flex flex-wrap gap-3 border-t border-midnight/15 pt-8">
                  <Link
                    href={activeStory.ctaHref}
                    onClick={() => setActiveStory(null)}
                    className="btn btn-dark"
                  >
                    {activeStory.ctaLabel}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setActiveStory(null)}
                    className="btn btn-light border border-midnight/25"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Scroll-to-Top Button (matches worldwide.kia.com/en/brand) */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            aria-label="Scroll to top"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.3, ease: KIA_EASE }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-midnight/15 bg-white text-midnight shadow-lg transition-transform hover:scale-105"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
              aria-hidden
            >
              <path
                d="M5 12.5L10 7.5L15 12.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </main>
  );
}
