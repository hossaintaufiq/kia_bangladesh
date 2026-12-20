/*
 * A model added in the CMS that the website has no photo set for yet: the words,
 * trims and specifications, with whichever pictures were uploaded. Once its
 * media is added to public/vehicles/{slug}, give it the full page.
 */
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/sections/Footer";
import { vehicleImage, type SiteVehicle } from "@/lib/site-content";

const LISTS = [
  ["highlights", "Highlights"],
  ["powertrain", "Powertrain"],
  ["exterior", "Exterior"],
  ["interior", "Interior"],
  ["safety", "Safety"],
  ["convenience", "Convenience"],
  ["infotainment", "Infotainment & Technology"],
] as const;

export default function NewModelPage({ vehicle: v }: { vehicle: SiteVehicle }) {
  return (
    <main>
      <section className="relative flex min-h-[80svh] items-end overflow-hidden bg-midnight text-white">
        <Image src={vehicleImage(v, "hero")} alt={v.heroAlt} fill priority sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,20,31,0.85),rgba(5,20,31,0.2))]" />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 min-[375px]:px-[31px] pb-14 md:px-16 lg:px-12 md:pb-20">
          <h1 className="text-[clamp(3.5rem,11vw,11rem)] font-light leading-[0.9] tracking-[-0.04em]">{v.name}</h1>
          <p className="mt-6 max-w-2xl text-[clamp(1.25rem,2vw,1.9rem)] font-light leading-snug">{v.tagline}</p>
          <Link href={`/test-drive?model=${v.slug}`} className="btn btn-light mt-8">
            Book a Test Drive
          </Link>
        </div>
      </section>

      {v.intro.body.length > 0 && (
        <section className="bg-white px-6 min-[375px]:px-[31px] py-24 md:px-16 lg:px-12">
          <div className="mx-auto max-w-3xl space-y-6 text-lg font-light leading-relaxed text-midnight/80">
            {v.intro.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>
      )}

      <section className="bg-stone px-6 min-[375px]:px-[31px] py-20 md:px-16 lg:px-12">
        <div className="mx-auto max-w-[1300px] space-y-4">
          <h2 className="text-4xl font-light tracking-tight">Specifications</h2>
          {v.specs.trims.map((trim) => (
            <details key={trim.name} className="bg-white p-6">
              <summary className="cursor-pointer text-xl font-bold">{trim.name}</summary>
              <div className="mt-6 grid gap-8 md:grid-cols-2">
                {LISTS.filter(([key]) => trim[key].length).map(([key, label]) => (
                  <div key={key}>
                    <h3 className="font-bold">{label}</h3>
                    <ul className="mt-2 list-disc space-y-1 pl-5 font-light">
                      {trim[key].map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </details>
          ))}
          {v.specs.disclaimer && <p className="text-xs text-ash">{v.specs.disclaimer}</p>}
        </div>
      </section>

      <Footer />
    </main>
  );
}
