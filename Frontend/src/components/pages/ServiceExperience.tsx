"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { KIA_EASE, ParallaxHero, Reveal } from "@/components/MotionPrimitives";
import ServiceBookingForm from "@/components/pages/ServiceBookingForm";
import { KIA_BD } from "@/data/kia-bd";

const CARE_PILLARS = [
  {
    letter: "C",
    title: "Connected",
    subtitle: "Connected through digital service",
    text: "Stay effortlessly informed from appointment scheduling to vehicle handover with digital service reminders, transparent maintenance estimates and dedicated advisor updates.",
    highlights: [
      "Direct online service appointment scheduling",
      "Transparent job estimates & inspection checklists",
      "Digital service history maintained by Meghna Automobiles Ltd.",
    ],
    image: "/vehicles/sorento/images/spotlight.webp",
  },
  {
    letter: "A",
    title: "Adaptive",
    subtitle: "Adaptive to your specific needs",
    text: "Every driver in Bangladesh moves differently. Through My Convenience, choose tailored periodic maintenance packages built around your mileage, Dhaka city traffic or inter-city highway travel.",
    highlights: [
      "My Convenience flexible maintenance plans",
      "Tailored schedules for petrol, diesel, hybrid & EV powertrains",
      "Priority bay allocation for pre-booked owners",
    ],
    image: "/vehicles/seltos/images/cabin.webp",
  },
  {
    letter: "R",
    title: "Responsive",
    subtitle: "Responsive through network and offerings",
    text: "Factory-trained Kia technicians at our authorized Tejgaon Service Centre pair Kia Global Diagnostic Systems (GDS) with genuine spare parts availability to keep downtime minimal.",
    highlights: [
      "Factory-certified Kia Bangladesh technicians",
      "Dedicated Kia GDS computerised diagnostics",
      "Genuine parts stock across SUV, MPV, Sedan & PBV models",
    ],
    image: "/vehicles/sportage/images/safety-1.webp",
  },
  {
    letter: "E",
    title: "Engage",
    subtitle: "Engage for a better future",
    text: "Proactive seasonal health checks, AC & battery care for Bangladesh's climate and sustainable workshop practices protect both your vehicle's longevity and peace of mind.",
    highlights: [
      "Monsoon & summer multi-point health inspections",
      "Genuine cabin air filtration & AC performance checks",
      "Warranty-preserving care that maximises resale value",
    ],
    image: "/vehicles/pv5/images/spotlight.webp",
  },
];

const PACKAGES = [
  {
    id: "essential",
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
    id: "plus",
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
    id: "corporate",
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

const GENUINE_CARDS = [
  {
    step: "01",
    title: "100% Kia Genuine Parts",
    text: "Manufactured to Kia Corporation's exact tolerances for braking, filtration, cooling and safety — keeping factory warranty coverage intact.",
  },
  {
    step: "02",
    title: "Kia GDS Diagnostics",
    text: "Factory-linked diagnostic tools read every sensor, ADAS radar and hybrid/EV module accurately, eliminating guesswork.",
  },
  {
    step: "03",
    title: "Authorized Accessories",
    text: "Model-specific all-weather mats, sunshades, sill plates and protective trims fitted cleanly by certified technicians.",
  },
];

export default function ServiceExperience() {
  const [activePillar, setActivePillar] = useState(0);
  const [activePackage, setActivePackage] = useState(0);

  const pillar = CARE_PILLARS[activePillar];
  const pkg = PACKAGES[activePackage];

  return (
    <main>
      <ParallaxHero
        image="/vehicles/sorento/images/closing.webp"
        alt="Kia Bangladesh Authorized Service — Kia Promise to Care"
        eyebrow={`Authorized Service · ${KIA_BD.distributor}`}
        title="Kia Promise to Care"
        subtitle="Kia will show you the power to surprise with dynamic and exciting ownership experiences that go beyond your expectations — backed by factory-trained care in Bangladesh."
      >
        <a href="#booking" className="btn btn-light">
          Book a service
        </a>
        <a href="#warranty" className="btn btn-dark border border-white/30">
          3-Year Warranty
        </a>
      </ParallaxHero>

      {/* Interactive C-A-R-E Promise to Care Section */}
      <section className="bg-white px-6 py-24 md:px-12 lg:py-36">
        <div className="mx-auto max-w-[1600px]">
          <Reveal className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
                Kia Promise to Care
              </p>
              <h2 className="mt-3 text-[clamp(2.1rem,3.8vw,3.6rem)] font-light leading-[1.06] tracking-[-0.02em]">
                Four pillars designed around every owner
              </h2>
            </div>
            <p className="text-lg font-light leading-relaxed text-midnight/75 lg:col-span-5 lg:col-start-8 lg:self-end">
              From periodic maintenance to Kia Genuine Parts and diagnostics,
              every visit to our authorized Tejgaon Service Centre follows Kia&apos;s
              global C·A·R·E standard.
            </p>
          </Reveal>

          {/* Interactive Pillar Selector + Animated Split Showcase */}
          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-5">
              <div className="border-t border-midnight/15">
                {CARE_PILLARS.map((item, idx) => {
                  const selected = idx === activePillar;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setActivePillar(idx)}
                      onMouseEnter={() => setActivePillar(idx)}
                      className="group flex w-full items-start gap-5 border-b border-midnight/15 py-6 text-left transition-colors"
                    >
                      <span
                        className={`mt-0.5 text-2xl font-bold transition-colors ${
                          selected ? "text-kia-red" : "text-midnight/25 group-hover:text-midnight/60"
                        }`}
                      >
                        {item.letter}
                      </span>
                      <div className="flex-1">
                        <span
                          className={`block text-2xl font-light tracking-tight transition-colors ${
                            selected ? "text-midnight" : "text-midnight/50 group-hover:text-midnight"
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="mt-1 block text-sm font-light text-ash">
                          {item.subtitle}
                        </span>
                      </div>
                      <span
                        aria-hidden
                        className={`mt-2 h-2 w-2 rounded-full transition-opacity ${
                          selected ? "bg-kia-red opacity-100" : "opacity-0"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: KIA_EASE }}
                  className="overflow-hidden bg-stone"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-midnight">
                    <Image
                      src={pillar.image}
                      alt={pillar.title}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-midnight/75 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-5 left-6 text-white">
                      <span className="text-xs font-bold uppercase tracking-widest text-white/75">
                        {pillar.subtitle}
                      </span>
                    </div>
                  </div>
                  <div className="p-8 md:p-10">
                    <p className="text-lg font-light leading-relaxed text-midnight/85">
                      {pillar.text}
                    </p>
                    <ul className="mt-6 space-y-2.5 border-t border-midnight/15 pt-6 text-sm font-light text-midnight/85">
                      {pillar.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-3">
                          <span
                            aria-hidden
                            className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-kia-red"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* My Convenience Maintenance Packages */}
      <section id="packages" className="bg-stone px-6 py-24 md:px-12 lg:py-36">
        <div className="mx-auto max-w-[1600px]">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-ash">
                My Convenience
              </p>
              <h2 className="mt-3 text-[clamp(2.1rem,3.8vw,3.6rem)] font-light leading-[1.06] tracking-[-0.02em]">
                Personalised maintenance packages
              </h2>
              <p className="mt-4 text-lg font-light text-midnight/75">
                Flexible care programmes designed around your driving habits,
                mileage and service expectations in Bangladesh.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="My Convenience packages"
              className="flex flex-wrap gap-3"
            >
              {PACKAGES.map((p, idx) => {
                const active = idx === activePackage;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActivePackage(idx)}
                    className={`rounded-full px-5 py-2.5 text-sm font-bold transition-colors ${
                      active
                        ? "bg-midnight text-white"
                        : "border border-midnight/20 bg-white text-midnight hover:border-midnight"
                    }`}
                  >
                    {p.name.replace("My Convenience ", "")}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: KIA_EASE }}
              className="mt-10 grid gap-10 bg-white p-8 md:p-14 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <span className="text-xs font-bold uppercase tracking-widest text-kia-red">
                  {pkg.tag}
                </span>
                <h3 className="mt-3 text-3xl font-light tracking-tight text-midnight md:text-4xl">
                  {pkg.name}
                </h3>
                <p className="mt-4 text-base font-light leading-relaxed text-midnight/80">
                  {pkg.summary}
                </p>
                <a href="#booking" className="btn btn-dark mt-8">
                  Select &amp; book service
                </a>
              </div>

              <div className="border-t border-midnight/10 pt-8 lg:col-span-6 lg:col-start-7 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                <p className="text-xs font-bold uppercase tracking-widest text-ash">
                  Included Inspection &amp; Care
                </p>
                <ul className="mt-5 space-y-4">
                  {pkg.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-base font-light text-midnight/85"
                    >
                      <span
                        aria-hidden
                        className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-kia-red"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Official Kia Bangladesh Warranty */}
      <section id="warranty" className="bg-white px-6 py-24 md:px-12 lg:py-36">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
              Authorized Coverage
            </p>
            <h2 className="mt-3 text-[clamp(2.1rem,3.8vw,3.6rem)] font-light leading-[1.06] tracking-[-0.02em]">
              Kia Bangladesh Official Warranty
            </h2>
            <p className="mt-6 text-[clamp(2.6rem,4.5vw,4.2rem)] font-bold leading-none tracking-tight text-midnight">
              {KIA_BD.warranty.headline}
            </p>
            <p className="mt-5 text-lg font-light leading-relaxed text-midnight/80">
              Every new vehicle delivered by {KIA_BD.distributor} is warranted
              against defects in materials and workmanship — repaired or
              replaced using Kia Genuine Parts at no charge for covered parts or
              labour.
            </p>
          </Reveal>

          <div className="space-y-6 lg:col-span-7">
            <Reveal delay={0.05} className="border-t-2 border-midnight bg-stone/60 p-8">
              <h3 className="text-xl font-bold text-midnight">
                Private Passenger Vehicles
              </h3>
              <p className="mt-2 text-base font-light leading-relaxed text-midnight/80">
                {KIA_BD.warranty.privateTerm}. Routine servicing at our
                authorized Tejgaon workshop according to your Owner&apos;s
                Manual keeps coverage fully protected.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="border-t-2 border-midnight bg-stone/60 p-8">
              <h3 className="text-xl font-bold text-midnight">
                Commercial &amp; Fleet Use
              </h3>
              <p className="mt-2 text-base font-light leading-relaxed text-midnight/80">
                {KIA_BD.warranty.commercialTerm}. Normal wear-and-tear items and
                periodic consumables are maintained through My Convenience
                packages.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Genuine Parts Dark Showcase */}
      <section id="parts" className="bg-midnight px-6 py-24 text-white md:px-12 lg:py-32">
        <div className="mx-auto max-w-[1600px]">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-white/60">
              Kia Genuine Parts &amp; Diagnostics
            </p>
            <h2 className="mt-3 text-[clamp(2.1rem,3.8vw,3.6rem)] font-light leading-[1.06] tracking-[-0.02em]">
              Engineered to keep your Kia performing like day one
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {GENUINE_CARDS.map((card, i) => (
              <Reveal
                key={card.title}
                delay={i * 0.08}
                className="border-t border-white/20 pt-6"
              >
                <span className="text-xs font-bold tracking-widest text-kia-red">
                  {card.step}
                </span>
                <h3 className="mt-3 text-2xl font-light tracking-tight">
                  {card.title}
                </h3>
                <p className="mt-3 text-base font-light leading-relaxed text-white/75">
                  {card.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Online Service Appointment Booking */}
      <section id="booking" className="bg-stone px-6 py-24 md:px-12 lg:py-36">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
              Authorized Service Centre
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.4vw,3.1rem)] font-light leading-[1.08] tracking-[-0.02em]">
              Book your service appointment
            </h2>
            <p className="mt-4 text-base font-light leading-relaxed text-midnight/75">
              Visit {KIA_BD.distributor}&apos;s flagship workshop in Tejgaon,
              Dhaka for scheduled maintenance, warranty care or diagnostics.
            </p>

            <div className="mt-10 space-y-3 border-t border-midnight/15 pt-6 text-sm">
              <p className="font-bold text-midnight">{KIA_BD.distributor}</p>
              <p className="font-light text-midnight/80">{KIA_BD.address}</p>
              <p className="pt-2">
                <a
                  href={KIA_BD.primaryPhoneHref}
                  className="font-bold text-midnight underline"
                >
                  {KIA_BD.phones[0]}
                </a>{" "}
                ·{" "}
                <a
                  href={KIA_BD.secondaryPhoneHref}
                  className="font-bold text-midnight underline"
                >
                  {KIA_BD.phones[1]}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${KIA_BD.email}`}
                  className="font-light text-ash hover:text-midnight"
                >
                  {KIA_BD.email}
                </a>
              </p>
              <div className="pt-4">
                <Link
                  href="/showroom"
                  className="link-draw pb-0.5 font-bold text-midnight"
                >
                  Visit our Showroom &amp; Service Centre →
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <ServiceBookingForm />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
