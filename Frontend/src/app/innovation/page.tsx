import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Innovation | Kia Bangladesh",
  description:
    "Explore Kia's technology roadmap — Plan S electrification, Software-Defined Vehicles, Kia Drive Wise Level 2 ADAS and Platform Beyond Vehicle (PBV).",
};

const PILLARS = [
  {
    id: "software",
    eyebrow: "Software & AI",
    title: "Software that keeps your Kia getting better",
    text: "Over-the-Air (OTA) software updates, Kia Connect telematics, Digital Key 2.0 and Android Automotive OS (on PV5) turn every cabin into an intelligent, connected companion that stays current long after delivery.",
    highlights: [
      "Over-the-Air (OTA) vehicle & infotainment updates",
      "Dual 12.3” curved panoramic navigation cockpits",
      "Digital Key 2.0 smartphone & NFC vehicle access",
      "Kia Connect remote climate, lock & vehicle diagnostics",
    ],
    image: "/kia/innovation-1.webp",
  },
  {
    id: "performance",
    eyebrow: "Performance & Electrification",
    title: "The evolution of efficient power",
    text: "Under Kia's global Plan S strategy, dedicated electric platforms and smart turbo-hybrid powertrains deliver responsive torque, quiet refinement and lower emissions without sacrificing long-distance usability.",
    highlights: [
      "Dedicated E-GMP.S electric platform with 30-min DC fast charging",
      "1.6L Turbo-Petrol Hybrid powertrains in Sorento & Sportage",
      "Vehicle-to-Load (V2L) 3.6 kW mobile power output on PV5",
      "Multi-Terrain AWD modes (Snow / Mud / Sand) & Drive Mode Select",
    ],
    image: "/kia/innovation-2.webp",
  },
  {
    id: "smart-city",
    eyebrow: "Smart City & Kia Drive Wise",
    title: "Intelligence built around urban safety",
    text: "Kia Drive Wise combines radar, cameras and ultrasonic sensors to anticipate hazards in busy city traffic and on open highways — helping protect drivers, passengers, pedestrians and cyclists alike.",
    highlights: [
      "Forward Collision-Avoidance Assist (Car, Pedestrian, Cyclist & Junction)",
      "360° Surround View Monitor & Blind-Spot View Monitor in cluster",
      "Highway Driving Assist 2, Lane Keeping & Smart Cruise Control",
      "Remote Smart Parking Assist (RSPA) for tight urban bays",
    ],
    image: "/kia/innovation-3.webp",
  },
  {
    id: "future-mobility",
    eyebrow: "Future Mobility · PBV",
    title: "Platform Beyond Vehicle — mobility shaped around you",
    text: "Kia's Platform Beyond Vehicle (PBV) architecture pairs a flat electric skateboard chassis with modular interiors — unlocking ultra-low 399 mm step-in access, wide sliding doors and flexible passenger or fleet configurations in the Kia PV5.",
    highlights: [
      "Flat-floor modular architecture with 1,330 l–3,615 l space",
      "Kia AddGear snap-in modular interior accessory ecosystem",
      "Up to 412 km WLTP electric driving range",
      "Built for families, executive shuttles and modern enterprise fleets",
    ],
    image: "/kia/innovation-4.webp",
  },
];

export default function InnovationPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-[82svh] items-end overflow-hidden bg-midnight text-white">
        <Image
          src="/kia/innovation-background.png"
          alt="Kia technology and innovation"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,20,31,0.94)_0%,rgba(5,20,31,0.45)_55%,rgba(5,20,31,0.65)_100%)]"
        />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 pt-36 md:px-12 md:pb-24">
          <p className="text-xs font-bold uppercase tracking-widest text-white/70">
            Plan S · Technology &amp; Electrification
          </p>
          <h1 className="mt-4 max-w-4xl text-[clamp(3rem,8vw,7.5rem)] font-light leading-[0.95] tracking-[-0.035em]">
            Technology that moves with you
          </h1>
          <p className="mt-6 max-w-2xl text-[clamp(1.1rem,1.8vw,1.5rem)] font-light leading-relaxed text-white/85">
            From intelligent Level 2 ADAS safety and hybrid efficiency to
            all-electric Purpose-Built Vehicles — explore the engineering behind
            every modern Kia.
          </p>
        </div>
      </section>

      {/* Four Innovation Pillars */}
      <section className="bg-white px-6 py-24 md:px-12 lg:py-36">
        <div className="mx-auto max-w-[1600px] space-y-28 lg:space-y-36">
          {PILLARS.map((p, idx) => (
            <article
              key={p.id}
              id={p.id}
              className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16"
            >
              <div
                className={`relative aspect-[16/11] overflow-hidden bg-midnight lg:col-span-6 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
                  {p.eyebrow}
                </p>
                <h2 className="mt-3 text-[clamp(2rem,3.4vw,3.2rem)] font-light leading-[1.08] tracking-[-0.02em] text-midnight">
                  {p.title}
                </h2>
                <p className="mt-5 text-lg font-light leading-relaxed text-midnight/80">
                  {p.text}
                </p>
                <ul className="mt-8 space-y-3 border-t border-midnight/15 pt-6 text-base font-light text-midnight/85">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3">
                      <span
                        aria-hidden
                        className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-kia-red"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Innovators Strip */}
      <section className="bg-stone px-6 py-24 md:px-12">
        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-ash">
              Experience It First-Hand
            </p>
            <h2 className="mt-2 text-[clamp(2rem,3.4vw,3.2rem)] font-light leading-tight tracking-tight">
              Explore our hybrid, ADAS and electric pioneers
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/vehicles/pv5" className="btn btn-dark">
              Explore PV5 Electric
            </Link>
            <Link href="/vehicles/sorento" className="btn btn-light border border-midnight/20">
              Explore Sorento Hybrid
            </Link>
            <Link href="/vehicles/carens-clavis" className="btn btn-light border border-midnight/20">
              Explore Carens Clavis
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
