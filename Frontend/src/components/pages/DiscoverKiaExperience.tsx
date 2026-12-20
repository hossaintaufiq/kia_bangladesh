"use client";

import { useSite } from "@/components/SiteProvider";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { KIA_EASE, ParallaxHero, Reveal } from "@/components/MotionPrimitives";

export default function DiscoverKiaExperience() {
  const { company: KIA_BD, heritage: HERITAGE, discoverDesign: DESIGN_PILLARS, discoverInnovation: INNOVATION_PILLARS } = useSite();
  const [activeYear, setActiveYear] = useState(4); // Highlight 2024 BD milestone or let user explore all
  const [activeDesign, setActiveDesign] = useState(0);
  const [activeInno, setActiveInno] = useState(0);

  const milestone = HERITAGE[activeYear];
  const designPillar = DESIGN_PILLARS[activeDesign];
  const innoPillar = INNOVATION_PILLARS[activeInno];

  return (
    <main>
      <ParallaxHero
        image="/kia/design-background.webp"
        alt="Discover Kia Bangladesh — Movement that Inspires"
        eyebrow={`Discover Kia · ${KIA_BD.distributor}`}
        title="Movement that inspires"
        subtitle="With the vision to make our mark and establish ourselves in the strongest markets globally, we bring Kia's global heritage, Opposites United design and future mobility to Bangladesh."
      >
        <a href="#heritage" className="btn btn-light">
          Explore Our Heritage
        </a>
        <Link href="/vehicles" className="btn btn-outline-light">
          Explore Vehicles
        </Link>
      </ParallaxHero>

      {/* Kia in Bangladesh Overview */}
      <section className="bg-white px-6 min-[375px]:px-[31px] py-24 md:px-16 lg:px-12 lg:py-36">
        <div className="mx-auto max-w-[1600px]">
          <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
                Kia Bangladesh Since {KIA_BD.establishedYear}
              </p>
              <h2 className="mt-3 text-[clamp(2.1rem,3.8vw,3.6rem)] font-light leading-[1.06] tracking-[-0.02em]">
                Built on trust, driven by innovation
              </h2>
            </div>

            <div className="space-y-5 text-lg font-light leading-relaxed text-midnight/80 lg:col-span-6 lg:col-start-7">
              <p>
                Since {KIA_BD.establishedYear},{" "}
                <strong className="font-bold text-midnight">
                  {KIA_BD.distributor}
                </strong>{" "}
                ({KIA_BD.parentGroup}) has been the sole authorized distributor
                of Kia Corporation in Bangladesh — recognized as{" "}
                <strong className="font-bold text-midnight">
                  Best Distributor of the Year in Asia ({KIA_BD.asiaAwardYear})
                </strong>{" "}
                and trusted by thousands of families and institutions across the
                country.
              </p>
              <p>
                From the locally assembled Kia Seltos and Bangladesh&apos;s
                favourite Sportage to the three-row Carens Clavis, flagship
                Sorento Hybrid and all-electric PV5, every vehicle reflects
                Kia&apos;s commitment to inspiring movement.
              </p>
              <div className="pt-2">
                <Link
                  href="/brand"
                  className="link-draw pb-0.5 text-base font-bold text-midnight"
                >
                  Read our full brand story →
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Animated Stat Row */}
          <dl className="mt-16 grid grid-cols-2 gap-8 border-t border-midnight/15 pt-12 lg:grid-cols-4">
            {[
              { value: "1944", label: "Kia founded in South Korea" },
              { value: "1996", label: "Sole distributor in Bangladesh" },
              { value: "1999", label: "Asia Best Distributor Award" },
              { value: "2024", label: "Seltos assembled in Bangladesh" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06}>
                <dt className="text-sm font-light text-ash">{s.label}</dt>
                <dd className="mt-2 text-[clamp(2.4rem,4vw,3.6rem)] font-light leading-none tracking-tight text-midnight">
                  {s.value}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Interactive Animated Heritage Timeline */}
      <section id="heritage" className="bg-stone px-6 min-[375px]:px-[31px] py-24 md:px-16 lg:px-12 lg:py-36">
        <div className="mx-auto max-w-[1600px]">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-ash">
                Interactive Timeline
              </p>
              <h2 className="mt-3 text-[clamp(2.1rem,3.8vw,3.6rem)] font-light leading-[1.06] tracking-[-0.02em]">
                Eight decades of movement
              </h2>
            </div>

            {/* Year Selector Rail */}
            <div
              role="tablist"
              aria-label="Kia heritage timeline"
              className="flex flex-wrap gap-x-6 gap-y-2 border-b border-midnight/15 pb-3"
            >
              {HERITAGE.map((h, idx) => {
                const selected = idx === activeYear;
                return (
                  <button
                    key={h.year}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveYear(idx)}
                    className={`relative pt-2 text-base tabular-nums transition-colors ${
                      selected
                        ? "font-bold text-midnight"
                        : "font-normal text-midnight/45 hover:text-midnight"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 top-0 h-[2px] transition-opacity ${
                        selected ? "bg-kia-red opacity-100" : "opacity-0"
                      }`}
                    />
                    {h.year}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: KIA_EASE }}
              className="mt-12 grid items-center gap-10 bg-white lg:grid-cols-12"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-midnight lg:col-span-7">
                <Image
                  src={milestone.image}
                  alt={milestone.title}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-8 md:p-12 lg:col-span-5">
                <span className="text-sm font-bold tracking-widest text-kia-red">
                  {milestone.year} · {milestone.eyebrow}
                </span>
                <h3 className="mt-3 text-3xl font-light leading-tight tracking-tight text-midnight md:text-4xl">
                  {milestone.title}
                </h3>
                <p className="mt-4 text-base font-light leading-relaxed text-midnight/80">
                  {milestone.text}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveYear((y) => (y - 1 + HERITAGE.length) % HERITAGE.length)
                    }
                    className="btn btn-sm btn-outline"
                  >
                    ← Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveYear((y) => (y + 1) % HERITAGE.length)}
                    className="btn btn-sm btn-outline"
                  >
                    Next milestone →
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Opposites United Design Interactive Showcase */}
      <section id="design" className="bg-white px-6 min-[375px]:px-[31px] py-24 md:px-16 lg:px-12 lg:py-36">
        <div className="mx-auto max-w-[1600px]">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
                Design Philosophy
              </p>
              <h2 className="mt-3 text-[clamp(2.1rem,3.8vw,3.6rem)] font-light leading-[1.06] tracking-[-0.02em]">
                Opposites United
              </h2>
              <p className="mt-4 text-lg font-light text-midnight/75">
                Five design pillars uniting nature, humanity and technology
                across every Kia silhouette.
              </p>
            </div>
            <Link
              href="/design"
              className="link-draw pb-0.5 text-base font-bold text-midnight"
            >
              Explore full Design gallery →
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-5">
              <div className="border-t border-midnight/15">
                {DESIGN_PILLARS.map((d, idx) => {
                  const active = idx === activeDesign;
                  return (
                    <button
                      key={d.number}
                      type="button"
                      onClick={() => setActiveDesign(idx)}
                      onMouseEnter={() => setActiveDesign(idx)}
                      className="flex w-full items-start gap-5 border-b border-midnight/15 py-5 text-left transition-colors"
                    >
                      <span
                        className={`text-xs font-bold tracking-widest ${
                          active ? "text-kia-red" : "text-ash"
                        }`}
                      >
                        {d.number}
                      </span>
                      <div className="flex-1">
                        <span
                          className={`block text-2xl font-light tracking-tight transition-colors ${
                            active ? "text-midnight" : "text-midnight/45 hover:text-midnight"
                          }`}
                        >
                          {d.title}
                        </span>
                        <div
                          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-premium ${
                            active
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="mt-2 text-sm font-light leading-relaxed text-midnight/75">
                              {d.text}
                            </p>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-midnight">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={designPillar.number}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: KIA_EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={designPillar.image}
                      alt={designPillar.title}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-midnight/75 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <span className="text-xs font-bold uppercase tracking-widest text-white/70">
                        Pillar {designPillar.number}
                      </span>
                      <p className="mt-1 text-2xl font-light tracking-tight">
                        {designPillar.title}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plan S Innovation Dark Section */}
      <section
        id="innovation"
        className="relative overflow-hidden bg-midnight px-6 min-[375px]:px-[31px] py-24 text-white md:px-16 lg:px-12 lg:py-36"
      >
        <Image
          src="/kia/innovation-background.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div aria-hidden className="absolute inset-0 bg-midnight/75" />

        <div className="relative mx-auto max-w-[1600px]">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-white/60">
                Plan S · Technology &amp; Electrification
              </p>
              <h2 className="mt-3 text-[clamp(2.1rem,3.8vw,3.6rem)] font-light leading-[1.06] tracking-[-0.02em]">
                Innovation built around life
              </h2>
            </div>
            <Link
              href="/innovation"
              className="link-draw pb-0.5 text-base font-bold text-white"
            >
              Explore full Innovation hub →
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="border-t border-white/20">
                {INNOVATION_PILLARS.map((it, idx) => {
                  const on = idx === activeInno;
                  return (
                    <button
                      key={it.title}
                      type="button"
                      onClick={() => setActiveInno(idx)}
                      onMouseEnter={() => setActiveInno(idx)}
                      className="block w-full border-b border-white/20 py-6 text-left"
                    >
                      <span
                        className={`block text-[clamp(1.5rem,2.6vw,2.4rem)] font-light tracking-tight transition-opacity duration-500 ${
                          on ? "opacity-100" : "opacity-45 hover:opacity-80"
                        }`}
                      >
                        {it.title}
                      </span>
                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-premium ${
                          on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="mt-3 max-w-lg text-base font-light leading-relaxed text-white/80">
                            {it.text}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-white/5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={innoPillar.title}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: KIA_EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={innoPillar.image}
                      alt={innoPillar.title}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kia & FIFA Closing Feature */}
      <section className="bg-white px-6 min-[375px]:px-[31px] py-24 md:px-16 lg:px-12 lg:py-36">
        <div className="mx-auto grid max-w-[1600px] items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="relative aspect-[16/10] overflow-hidden bg-midnight lg:col-span-7">
            <Image
              src="/kia/brand-3.webp"
              alt="Kia Official Mobility Partner of FIFA World Cup 2026"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
              Global Partnership
            </p>
            <h2 className="mt-3 text-[clamp(1.625rem,3.4vw,3.2rem)] font-light leading-[1.08] tracking-[-0.02em]">
              Kia &amp; FIFA World Cup 2026™
            </h2>
            <p className="mt-5 text-lg font-light leading-relaxed text-midnight/80">
              Inspiring football fans around the world and across Bangladesh
              through official tournament mobility, community programmes and
              next-generation SUVs &amp; EVs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/showroom" className="btn btn-dark">
                Visit Tejgaon Showroom
              </Link>
              <Link
                href="/test-drive"
                className="btn btn-outline"
              >
                Book a Test Drive
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
