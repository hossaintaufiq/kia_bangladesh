import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Design | Opposites United | Kia Bangladesh",
  description:
    "Explore Opposites United — Kia's global design philosophy uniting nature, humanity and technology into every silhouette, cabin and sustainable detail.",
};

const PILLARS = [
  {
    number: "01",
    title: "Bold for Nature",
    text: "Inspired by the organic textures, forms and tones of the natural world — translated into honest, architectural proportions and tactile interior materials.",
  },
  {
    number: "02",
    title: "Joy for Reason",
    text: "Emotional warmth balanced with everyday clarity. Cabins feel calm, sunlit and welcoming while putting every display and control effortlessly within reach.",
  },
  {
    number: "03",
    title: "Power to Progress",
    text: "Driven by Kia's engineering heritage, continuously evolving silhouettes, aerodynamic efficiency and bold lighting signatures for the next era of mobility.",
  },
  {
    number: "04",
    title: "Technology for Life",
    text: "Human-centric interfaces, panoramic curved displays and thoughtful ambient lighting that elevate interaction between people and their vehicles.",
  },
  {
    number: "05",
    title: "Tension for Serenity",
    text: "Crisp geometric lines contrasted with clean, uninterrupted surfaces create visual energy that resolves into composed modern elegance.",
  },
];

const SIGNATURES = [
  {
    title: "Digital Tiger Face & Star-Map Lighting",
    text: "Kia's iconic tiger-nose grille evolves into a sculpted Digital Tiger Face framed by razor-sharp Star-Map LED daytime running lights across Seltos, Sonet, Carens Clavis, Sorento, Sportage and PV5.",
    image: "/vehicles/seltos/images/detail-1.webp",
  },
  {
    title: "Sustainable Cabin Craftsmanship",
    text: "Guided by Kia's 10 Must-Have Sustainability Items, modern cabins embrace bio-based leatherette, recycled PET fabrics, BTX-free paint and low-impact materials without sacrificing luxury.",
    image: "/vehicles/pv5/images/cabin.webp",
  },
];

export default function DesignPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-[82svh] items-end overflow-hidden bg-midnight text-white">
        <Image
          src="/kia/design-background.webp"
          alt="Kia Opposites United design philosophy"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,20,31,0.9)_0%,rgba(5,20,31,0.25)_55%,rgba(5,20,31,0.45)_100%)]"
        />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 pt-36 md:px-12 md:pb-24">
          <p className="text-xs font-bold uppercase tracking-widest text-white/70">
            Opposites United
          </p>
          <h1 className="mt-4 max-w-4xl text-[clamp(3rem,8vw,7.5rem)] font-light leading-[0.95] tracking-[-0.035em]">
            Design that finds possibility in contrast
          </h1>
          <p className="mt-6 max-w-2xl text-[clamp(1.1rem,1.8vw,1.5rem)] font-light leading-relaxed text-white/85">
            Opposites United draws creative energy from the tension between
            nature and humanity — shaping bold exteriors and serene, intuitive
            spaces across every Kia vehicle.
          </p>
        </div>
      </section>

      {/* Five Pillars */}
      <section id="opposites-united" className="bg-white px-6 py-24 md:px-12 lg:py-36">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-ash">
                Five Design Pillars
              </p>
              <h2 className="mt-3 text-[clamp(2.2rem,4vw,3.8rem)] font-light leading-[1.05] tracking-[-0.02em]">
                Five ideas that guide every line
              </h2>
            </div>
            <p className="text-lg font-light leading-relaxed text-midnight/80 lg:col-span-6 lg:col-start-7 lg:self-end">
              Rather than following fleeting trends, Kia&apos;s global design
              studios work from five enduring principles that balance visual
              drama with everyday clarity and sustainability.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((p) => (
              <article
                key={p.number}
                className="border-t border-midnight/20 pt-6"
              >
                <span className="text-xs font-bold tracking-widest text-kia-red">
                  {p.number}
                </span>
                <h3 className="mt-3 text-2xl font-light tracking-tight text-midnight">
                  {p.title}
                </h3>
                <p className="mt-3 text-base font-light leading-relaxed text-midnight/75">
                  {p.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Creators & Nature Editorial Grid */}
      <section id="creators" className="bg-stone px-6 py-24 md:px-12 lg:py-36">
        <div className="mx-auto max-w-[1600px] space-y-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="relative aspect-[16/10] overflow-hidden bg-midnight lg:col-span-7">
              <Image
                src="/kia/design-2.webp"
                alt="Kia global design creators"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-ash">
                Meet the Creators
              </p>
              <h2 className="mt-3 text-[clamp(2rem,3.4vw,3.2rem)] font-light leading-[1.08] tracking-[-0.02em]">
                Global studios, one unmistakable voice
              </h2>
              <p className="mt-5 text-lg font-light leading-relaxed text-midnight/80">
                Designers across Seoul, Frankfurt, Irvine and Shanghai
                collaborate across architecture, colour, material and UX to give
                each Kia its own personality while remaining unmistakably part
                of one family.
              </p>
            </div>
          </div>

          <div
            id="nature"
            className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
          >
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-ash">
                Inspiration from Nature
              </p>
              <h2 className="mt-3 text-[clamp(2rem,3.4vw,3.2rem)] font-light leading-[1.08] tracking-[-0.02em]">
                Honest palettes and tactile serenity
              </h2>
              <p className="mt-5 text-lg font-light leading-relaxed text-midnight/80">
                Mineral greys, deep ocean blues, frost silvers and forest greens
                bring calm natural depth to Kia&apos;s exterior finishes and
                two-tone interiors.
              </p>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden bg-midnight lg:col-span-7">
              <Image
                src="/kia/design-3.webp"
                alt="Kia inspiration from nature"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Design Signatures */}
      <section id="exhibition" className="bg-white px-6 py-24 md:px-12 lg:py-36">
        <div className="mx-auto max-w-[1600px]">
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-midnight md:aspect-[21/9]">
            <Image
              src="/kia/design-4.webp"
              alt="Kia Opposites United design exhibition"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white md:p-14">
              <p className="text-xs font-bold uppercase tracking-widest text-white/70">
                Design Exhibition
              </p>
              <h2 className="mt-2 max-w-2xl text-[clamp(2rem,3.6vw,3.4rem)] font-light leading-tight tracking-tight">
                Where art, light and mobility converge
              </h2>
            </div>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {SIGNATURES.map((s) => (
              <figure key={s.title}>
                <div className="relative aspect-[16/10] overflow-hidden bg-midnight">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-6">
                  <h3 className="text-2xl font-light tracking-tight text-midnight">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-base font-light leading-relaxed text-midnight/75">
                    {s.text}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap gap-3">
            <Link href="/vehicles" className="btn btn-dark">
              See design across our vehicles
            </Link>
            <Link href="/test-drive" className="btn btn-light border border-midnight/25">
              Book a test drive
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
