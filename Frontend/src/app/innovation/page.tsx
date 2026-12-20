import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/sections/Footer";
import { getSite, pageSeo } from "@/lib/cms";

export const generateMetadata = (): Promise<Metadata> => pageSeo("innovation");

export default async function InnovationPage() {
  const { technology: PILLARS } = await getSite();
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
        <div className="relative mx-auto w-full max-w-[1600px] px-6 min-[375px]:px-[31px] pb-16 pt-36 md:px-16 lg:px-12 md:pb-24">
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
      <section className="bg-white px-6 min-[375px]:px-[31px] py-24 md:px-16 lg:px-12 lg:py-36">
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
                <h2 className="mt-3 text-[clamp(1.625rem,3.4vw,3.2rem)] font-light leading-[1.08] tracking-[-0.02em] text-midnight">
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
      <section className="bg-stone px-6 min-[375px]:px-[31px] py-24 md:px-16 lg:px-12">
        <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-ash">
              Experience It First-Hand
            </p>
            <h2 className="mt-2 text-[clamp(1.625rem,3.4vw,3.2rem)] font-light leading-tight tracking-tight">
              Explore our hybrid, ADAS and electric pioneers
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/vehicles/pv5" className="btn btn-dark">
              Explore PV5 Electric
            </Link>
            <Link href="/vehicles/sorento" className="btn btn-outline">
              Explore Sorento Hybrid
            </Link>
            <Link href="/vehicles/carens-clavis" className="btn btn-outline">
              Explore Carens Clavis
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
