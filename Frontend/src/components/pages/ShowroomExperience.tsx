"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { KIA_EASE, ParallaxHero, Reveal } from "@/components/MotionPrimitives";
import ContactForm from "@/components/pages/ContactForm";
import { KIA_BD, SHOWROOMS } from "@/data/kia-bd";
import { VEHICLES } from "@/data/vehicles";
import { vehicleAssets } from "@/data/vehicles/assets";

const VISIT_MODES = [
  {
    id: "purchase",
    eyebrow: "New Vehicle Consultation",
    title: "Explore & Purchase",
    text: "Step inside our Tejgaon showroom to inspect exterior finishes, interior upholstery and trim options in person with dedicated Kia Bangladesh product specialists.",
    cta: "Explore all vehicles",
    href: "/vehicles",
    image: "/vehicles/seltos/images/hero.webp",
  },
  {
    id: "test-drive",
    eyebrow: "Behind the Wheel",
    title: "Book a Test Drive",
    text: "Experience Kia's ride refinement, panoramic displays and ADAS safety firsthand on Dhaka roads — pre-book your preferred model and time slot online.",
    cta: "Schedule a test drive",
    href: "/test-drive",
    image: "/vehicles/sportage/images/hero.webp",
  },
  {
    id: "service",
    eyebrow: "Authorized Workshop",
    title: "Service & Genuine Parts",
    text: "Conveniently co-located with our authorized Meghna Automobiles Ltd. workshop for periodic maintenance, warranty care, GDS diagnostics and Kia Genuine Parts.",
    cta: "Explore Kia Service",
    href: "/service",
    image: "/vehicles/sorento/images/cabin.webp",
  },
];

export default function ShowroomExperience() {
  const [activeVisit, setActiveVisit] = useState(0);
  const visit = VISIT_MODES[activeVisit];
  const [city, setCity] = useState(0);
  const showroom = SHOWROOMS[city];

  return (
    <main>
      <ParallaxHero
        image="/kia/brand-background.webp"
        alt="Kia Bangladesh Flagship Showroom — Tejgaon, Dhaka"
        eyebrow={`${KIA_BD.distributor} · Dhaka Flagship`}
        title="Visit our showroom"
        subtitle="We offer products and services that befit our vision of turning cars from mere modes of transport into new lifestyle spaces."
      >
        <a
          href={KIA_BD.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-light"
        >
          Get Google Maps directions
        </a>
        <Link href="/test-drive" className="btn btn-dark border border-white/30">
          Book a test drive
        </Link>
      </ParallaxHero>

      {/* For Test Drive, Purchase or Service — Animated Interactive Selector */}
      <section className="bg-white px-6 py-24 md:px-12 lg:py-36">
        <div className="mx-auto max-w-[1600px]">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
                For Test Drive, Purchase or Service
              </p>
              <h2 className="mt-3 text-[clamp(2.1rem,3.8vw,3.6rem)] font-light leading-[1.06] tracking-[-0.02em]">
                One destination for your entire Kia journey
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Showroom visit options"
              className="flex flex-wrap gap-6 border-b border-midnight/15 pb-3"
            >
              {VISIT_MODES.map((m, idx) => {
                const selected = idx === activeVisit;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveVisit(idx)}
                    className={`relative pt-2 text-sm transition-colors ${
                      selected
                        ? "font-bold text-midnight"
                        : "font-normal text-midnight/55 hover:text-midnight"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 top-0 h-[2px] transition-opacity ${
                        selected ? "bg-kia-red opacity-100" : "opacity-0"
                      }`}
                    />
                    {m.title}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={visit.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: KIA_EASE }}
              className="mt-12 grid items-center gap-10 bg-stone lg:grid-cols-12"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-midnight lg:col-span-7">
                <Image
                  src={visit.image}
                  alt={visit.title}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-8 md:p-12 lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
                  {visit.eyebrow}
                </p>
                <h3 className="mt-3 text-3xl font-light tracking-tight text-midnight md:text-4xl">
                  {visit.title}
                </h3>
                <p className="mt-4 text-base font-light leading-relaxed text-midnight/80">
                  {visit.text}
                </p>
                <Link href={visit.href} className="btn btn-dark mt-8">
                  {visit.cta}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Showroom locations + Corporate Fleet Desk */}
      <section className="bg-stone px-6 py-24 md:px-12 lg:py-36">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div
              role="tablist"
              aria-label="Showroom location"
              className="mb-10 flex gap-8 border-b border-midnight/15"
            >
              {SHOWROOMS.map((s, idx) => {
                const selected = idx === city;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setCity(idx)}
                    className={`-mb-px border-b-2 pb-3 text-lg transition-colors ${
                      selected
                        ? "border-kia-red font-bold text-midnight"
                        : "border-transparent font-normal text-midnight/55 hover:text-midnight"
                    }`}
                  >
                    {s.city}
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
              {showroom.label}
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.3rem)] font-light leading-[1.08] tracking-[-0.02em]">
              {showroom.title}
            </h2>
            <p className="mt-5 text-lg font-light leading-relaxed text-midnight/80">
              Operated by{" "}
              <strong className="font-bold text-midnight">
                {KIA_BD.distributor}
              </strong>
              , sole authorized distributor of Kia Corporation in Bangladesh
              since {KIA_BD.establishedYear}.
            </p>

            <dl className="mt-10 space-y-6 border-t border-midnight/15 pt-8">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-ash">
                  Address
                </dt>
                <dd className="mt-1.5 text-lg font-normal text-midnight">
                  {showroom.address}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-ash">
                  Sales &amp; Customer Care Hotlines
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-x-6 gap-y-2 text-lg font-bold text-midnight">
                  <a href={KIA_BD.primaryPhoneHref} className="hover:underline">
                    {KIA_BD.phones[0]}
                  </a>
                  <a href={KIA_BD.secondaryPhoneHref} className="hover:underline">
                    {KIA_BD.phones[1]}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-ash">
                  Email
                </dt>
                <dd className="mt-1.5 text-lg font-normal text-midnight">
                  <a href={`mailto:${KIA_BD.email}`} className="hover:underline">
                    {KIA_BD.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-ash">
                  Official Social
                </dt>
                <dd className="mt-1.5">
                  <a
                    href={KIA_BD.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-draw pb-0.5 text-base font-bold text-midnight"
                  >
                    Kia Bangladesh on Facebook →
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={showroom.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark"
              >
                Open in Google Maps
              </a>
              <a
                href="#contact"
                className="btn btn-light border border-midnight/25"
              >
                Send an inquiry
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-8 lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-white lg:aspect-[16/10]">
              <iframe
                key={showroom.id}
                src={showroom.embedUrl}
                title={`Map of the Kia showroom in ${showroom.city}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>

            <div
              id="corporate"
              className="border-t-2 border-midnight bg-white p-8 md:p-10"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
                Corporate, Government &amp; Bulk Orders
              </p>
              <h3 className="mt-2 text-2xl font-light tracking-tight text-midnight">
                Dedicated Institutional &amp; Fleet Sales
              </h3>
              <p className="mt-3 text-base font-light leading-relaxed text-midnight/80">
                For diplomatic missions, corporate fleets, NGOs and government
                bulk orders across Bangladesh, connect directly with our
                corporate desk.
              </p>
              <div className="mt-5 border-t border-midnight/15 pt-4 text-sm">
                <p className="font-bold text-midnight">
                  {KIA_BD.corporateContact}
                </p>
                <p className="mt-1 font-light text-midnight/80">
                  {KIA_BD.distributor} ·{" "}
                  <a
                    href={`mailto:${KIA_BD.email}`}
                    className="font-bold text-midnight underline"
                  >
                    {KIA_BD.email}
                  </a>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Models Available to Experience in Showroom */}
      <section className="bg-midnight px-6 py-24 text-white md:px-12 lg:py-32">
        <div className="mx-auto max-w-[1600px]">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/60">
                In the Showroom
              </p>
              <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.3rem)] font-light leading-[1.08] tracking-[-0.02em]">
                Explore the Kia Bangladesh lineup
              </h2>
            </div>
            <Link href="/vehicles" className="link-draw pb-0.5 text-base font-bold text-white">
              Compare all 8 models →
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VEHICLES.map((v, i) => {
              const a = vehicleAssets(v.slug);
              return (
                <Reveal key={v.slug} delay={i * 0.04}>
                  <Link
                    href={`/vehicles/${v.slug}`}
                    className="group flex h-full flex-col justify-between border border-white/15 bg-white/[0.03] p-6 transition-colors hover:border-white/40 hover:bg-white/[0.07]"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                        {v.category}
                      </span>
                      <h3 className="mt-1 text-2xl font-light tracking-tight">
                        Kia {v.name}
                      </h3>
                    </div>
                    <div className="relative my-6 flex h-[108px] items-center justify-center">
                      <Image
                        src={a.image("nav")}
                        alt={`Kia ${v.name}`}
                        width={220}
                        height={96}
                        className="max-h-[96px] w-auto object-contain transition-transform duration-500 ease-premium group-hover:scale-105"
                      />
                    </div>
                    <span className="text-xs font-bold text-white/80 group-hover:text-white group-hover:underline">
                      Explore 360° &amp; specs →
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Us — "Tell Us How to Reach You" */}
      <section id="contact" className="bg-white px-6 py-24 md:px-12 lg:py-36">
        <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
              Contact Us
            </p>
            <h2 className="mt-3 text-[clamp(2rem,3.4vw,3.1rem)] font-light leading-[1.08] tracking-[-0.02em]">
              Tell us how to reach you
            </h2>
            <p className="mt-4 text-base font-light leading-relaxed text-midnight/75">
              Ask about BDT pricing, local stock availability, test drive slots
              or corporate fleet proposals. Our Dhaka showroom specialists will
              follow up directly.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
