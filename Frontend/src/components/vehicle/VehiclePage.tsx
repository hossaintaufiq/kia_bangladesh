import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/sections/Footer";
import { vehicleAssets } from "@/data/vehicles/assets";
import { vehicleImage, type SiteVehicle } from "@/lib/site-content";
import VehicleSpecs from "./VehicleSpecs";
import Clip from "./Clip";
import CarInformation from "./CarInformation";
import SectionNav from "./SectionNav";
import Gallery from "./Gallery";
import Technology, { type TechItem } from "./Technology";
import { GALLERY, isPlaceholder } from "@/data/vehicles/media";
import { engineTypes } from "@/data/vehicles/engine";

const H2 = "text-[clamp(1.625rem,3.8vw,3.75rem)] font-light leading-[1.05] tracking-[-0.02em]";
const BODY = "text-lg font-light leading-relaxed";

/**
 * One page template for every vehicle. All words come from the vehicle's data
 * file, and media from its slot-named files or CMS overrides.
 */
export default function VehiclePage({ vehicle: v }: { vehicle: SiteVehicle }) {
  const a = vehicleAssets(v.slug);
  const hasVideos = v.hasVideos !== false;
  const img = (slot: "hero" | "closing" | "cabin" | "spotlight") => vehicleImage(v, slot);

  const engines = engineTypes(v.specs);

  const photo = (slot: string) => {
    if (slot.startsWith("video:")) return a.poster(slot.slice(6));
    if (slot === "hero" || slot === "closing" || slot === "cabin" || slot === "spotlight") return img(slot);
    return a.image(slot);
  };
  const gallery = GALLERY[v.slug];
  const spotlightImage =
    !isPlaceholder(v.slug, "spotlight") ? img("spotlight") : null;
  const spotlightDetails = v.spotlight.details
    .map((d, n) => ({ ...d, n: n + 1 }))
    .filter((d) => !isPlaceholder(v.slug, `spotlight-detail-${d.n}`));

  const technology: TechItem[] = [
    ...v.safety.items.map((f, n) => ({
      title: f.title,
      text: f.text,
      alt: f.alt,
      image: isPlaceholder(v.slug, `safety-${n + 1}`) ? undefined : a.setImage("safety", n + 1),
    })),
    {
      title: v.safety.clip.title,
      text: v.safety.clip.text,
      alt: v.safety.clip.label,
      image: isPlaceholder(v.slug, "video:safety-clip") ? undefined : a.poster("safety-clip"),
      video: "safety-clip",
    },
  ];

  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-midnight text-white">
        <Image
          src={img("hero")}
          alt={v.heroAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_60%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,20,31,0.85)_0%,rgba(5,20,31,0.1)_55%,rgba(5,20,31,0.35)_100%)]"
        />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 min-[375px]:px-[31px] pb-14 md:px-16 lg:px-12 md:pb-20">
          {engines && (
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-white/80">{engines}</p>
          )}
          <h1 className="text-[clamp(4rem,13vw,13rem)] font-light leading-[0.9] tracking-[-0.04em]">
            {v.name}
          </h1>
          <p className="mt-6 max-w-2xl text-[clamp(1.25rem,2vw,1.9rem)] font-light leading-snug">
            {v.tagline}
          </p>
          <Link href={`/test-drive?model=${v.slug}`} className="btn btn-light mt-8">
            Book a Test Drive
          </Link>
        </div>
      </section>

      <CarInformation slug={v.slug} name={v.name} />
      <SectionNav name={v.name} />

      {/* 360° view, then the feature sections, then the specification */}
      <VehicleSpecs
        slug={v.slug}
        name={v.name}
        coloursTitle={v.colours.title}
        colours={v.colours.items}
        frames={v.colours.frames}
        zoom={v.colours.zoom}
        specs={v.specs}
      >

      {/* Introduction */}
      <section className="bg-white px-6 min-[375px]:px-[31px] py-24 md:px-16 lg:px-12 lg:py-40">
        <div className="mx-auto grid max-w-[1600px] gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <h2 className={H2}>
            {v.intro.title[0]}
            <br />
            {v.intro.title[1]}
          </h2>
          <div className={`max-w-xl space-y-6 text-midnight/80 ${BODY}`}>
            {v.intro.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Design */}
      <section className="bg-stone px-6 min-[375px]:px-[31px] py-24 md:px-16 lg:px-12 lg:py-40">
        <div className="mx-auto max-w-[1600px]">
          <div className="relative aspect-[3/2] w-full overflow-hidden bg-midnight md:aspect-[16/9]">
            <Clip slug={v.slug} slot="film" label={v.design.filmLabel} hasVideo={hasVideos} />
          </div>
          <div className="mt-12 grid gap-8 lg:mt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
            <h2 className={H2}>
              {v.design.title[0]}
              <br />
              {v.design.title[1]}
            </h2>
            <p className={`max-w-xl text-midnight/80 ${BODY}`}>{v.design.text}</p>
          </div>

          <div className="mt-20 grid gap-x-2 gap-y-12 md:grid-cols-2 lg:mt-32">
            {v.design.details.map((d, n) => (
              <figure key={d.title}>
                <div className="relative aspect-[16/10] overflow-hidden bg-white">
                  <Image
                    src={a.setImage("detail", n + 1)}
                    alt={d.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-5">
                  <h3 className="text-2xl font-light tracking-tight">{d.title}</h3>
                  <p className={`mt-2 max-w-md text-midnight/75 ${BODY}`}>{d.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Spotlight */}
      <section className="relative overflow-hidden bg-midnight text-white">
        {spotlightImage ? (
          <div className="relative aspect-[4/5] w-full md:aspect-[16/8]">
            <Image src={spotlightImage} alt={v.spotlight.alt} fill sizes="100vw" className="object-cover object-[50%_65%]" />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,20,31,0.85),transparent_60%)]" />
            <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1600px] px-6 min-[375px]:px-[31px] pb-10 md:px-16 lg:px-12 md:pb-16">
              <h2 className={H2}>{v.spotlight.title}</h2>
              <p className={`mt-5 max-w-xl text-white/85 ${BODY}`}>{v.spotlight.text}</p>
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-[1600px] px-6 min-[375px]:px-[31px] py-24 md:px-16 lg:px-12 lg:py-32">
            <h2 className={H2}>{v.spotlight.title}</h2>
            <p className={`mt-5 max-w-xl text-white/85 ${BODY}`}>{v.spotlight.text}</p>
          </div>
        )}
        {spotlightDetails.length > 0 && (
          <div className="mx-auto grid max-w-[1600px] gap-2 px-6 min-[375px]:px-[31px] py-16 md:grid-cols-2 md:px-16 lg:px-12 lg:py-24">
            {spotlightDetails.map((d) => (
              <figure key={d.label}>
                <div className="relative aspect-[16/8] overflow-hidden bg-midnight">
                  <Image src={a.setImage("spotlight-detail", d.n)} alt={d.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-4 text-lg font-light text-white/80">{d.label}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      {/* Interior */}
      <section className="bg-white">
        <div className="relative aspect-[4/5] w-full md:aspect-[16/8]">
          <Image
            src={img("cabin")}
            alt={v.interior.cabinAlt}
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,20,31,0.8),transparent_55%)]"
          />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1600px] px-6 min-[375px]:px-[31px] pb-10 text-white md:px-16 lg:px-12 md:pb-16">
            <h2 className={H2}>{v.interior.title}</h2>
            <p className={`mt-5 max-w-xl text-white/85 ${BODY}`}>{v.interior.text}</p>
          </div>
        </div>

        <div className="mx-auto grid max-w-[1600px] gap-10 px-6 min-[375px]:px-[31px] py-20 md:grid-cols-2 md:gap-x-2 md:gap-y-16 md:px-16 lg:px-12 lg:py-32">
          {v.interior.clips.map((c, n) =>
            isPlaceholder(v.slug, `video:clip-${n + 1}`) ? null : (
            <figure key={c.title}>
              <div className="relative aspect-[16/10] overflow-hidden bg-midnight">
                <Clip slug={v.slug} slot={n === 0 ? "clip-1" : "clip-2"} label={c.label} hasVideo={hasVideos} />
              </div>
              <figcaption className="mt-5">
                <h3 className="text-2xl font-light tracking-tight">{c.title}</h3>
                <p className={`mt-2 max-w-md text-midnight/75 ${BODY}`}>{c.text}</p>
              </figcaption>
            </figure>
            ),
          )}
          {v.interior.features.map((f, n) => (
            <figure key={f.title}>
              <div className="relative aspect-[16/10] overflow-hidden bg-midnight">
                <Image
                  src={a.setImage("feature", n + 1)}
                  alt={f.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-5">
                <h3 className="text-2xl font-light tracking-tight">{f.title}</h3>
                <p className={`mt-2 max-w-md text-midnight/75 ${BODY}`}>{f.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Technology slug={v.slug} title={v.safety.title} items={technology} hasVideo={hasVideos} />

      {/* Experience */}
      <section className="relative overflow-hidden bg-midnight text-white">
        <Clip slug={v.slug} slot="tour" label={v.experience.label} hasVideo={hasVideos} />
        <div aria-hidden className="absolute inset-0 bg-midnight/70" />
        <div className="relative mx-auto max-w-[1600px] px-6 min-[375px]:px-[31px] py-24 md:px-16 lg:px-12 lg:py-40">
          <h2 className={`${H2} max-w-3xl`}>{v.experience.title}</h2>
          <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-24">
            {v.experience.items.map((i) => (
              <div key={i.title}>
                <h3 className="text-2xl font-light tracking-tight">{i.title}</h3>
                <p className={`mt-4 max-w-md text-white/80 ${BODY}`}>{i.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {gallery && (
        <Gallery name={v.name} exterior={gallery.exterior.map(photo)} interior={gallery.interior.map(photo)} />
      )}
      </VehicleSpecs>

      {/* Closing call to action */}
      <section className="relative flex min-h-[80svh] items-end overflow-hidden bg-midnight text-white">
        <Image
          src={img("closing")}
          alt={v.closing.alt}
          fill
          sizes="100vw"
          className="object-cover object-[50%_70%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,20,31,0.85),rgba(5,20,31,0.15)_60%)]"
        />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 min-[375px]:px-[31px] pb-14 md:px-16 lg:px-12 md:pb-20">
          <h2 className={`${H2} max-w-3xl`}>{v.closing.title}</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/test-drive?model=${v.slug}`} className="btn btn-light">
              Book a Test Drive
            </Link>
            <Link href="/showroom" className="btn btn-light">
              Find a Showroom
            </Link>
          </div>
          <p className="mt-10 max-w-2xl text-sm font-light text-white/60">
            Features, colours and equipment vary by trim and market. Images are for illustration.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
