"use client";

import { useState } from "react";
import Image from "next/image";
import Clip from "./Clip";
import Overlay from "./Overlay";
import type { VideoSlot } from "@/data/vehicles/assets";

export type TechItem = {
  title: string;
  text: string;
  alt: string;
  /** Missing when no real picture exists for this feature. */
  image?: string;
  video?: VideoSlot;
};

type Props = { slug: string; title: string; items: TechItem[]; hasVideo: boolean };

/** Advanced technology tiles with a detail popup (swipe row on phones). */
export default function Technology({ slug, title, items, hasVideo }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  // Tiles with pictures lead, so the large tile is never an empty one.
  const tiles = [...items].sort((a, b) => Number(!a.image) - Number(!b.image));
  const current = open === null ? null : tiles[open];
  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + tiles.length) % tiles.length));

  return (
    <section className="bg-midnight px-6 min-[375px]:px-[31px] py-24 text-white md:px-16 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1300px]">
        <p className="text-sm font-light text-white/60">Advanced technology</p>
        <h2 className="mt-2 max-w-3xl text-[clamp(1.625rem,3.6vw,3.25rem)] font-light leading-[1.08] tracking-[-0.02em]">
          {title}
        </h2>

        <ul className="-mx-6 mt-12 flex snap-x snap-mandatory gap-2 overflow-x-auto px-6 pb-3 lg:mx-0 lg:grid lg:aspect-[2/1] lg:grid-cols-4 lg:grid-rows-2 lg:overflow-visible lg:p-0">
          {tiles.map((t, i) => (
            <li key={t.title} className={`w-[82%] shrink-0 snap-center sm:w-[60%] lg:w-auto ${i === 0 ? "lg:col-span-2 lg:row-span-2" : ""}`}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-haspopup="dialog"
                className="group relative block aspect-[4/3] h-full w-full overflow-hidden bg-white/[0.06] text-left lg:aspect-auto"
              >
                {t.image && (
                  <>
                    <Image
                      src={t.image}
                      alt={t.alt}
                      fill
                      sizes={i === 0 ? "(min-width: 1024px) 50vw, 82vw" : "(min-width: 1024px) 25vw, 82vw"}
                      className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.04]"
                    />
                    <span aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,20,31,0.92),rgba(5,20,31,0.15)_60%)]" />
                  </>
                )}
                {!t.image && (
                  <span className="absolute inset-x-0 top-0 line-clamp-4 p-5 text-sm font-light leading-relaxed text-white/70">
                    {t.text}
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                  <span className={`font-bold leading-snug ${i === 0 ? "text-xl lg:text-2xl" : "text-base"}`}>{t.title}</span>
                  <span aria-hidden className="text-2xl font-light leading-none">+</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {current && (
        <Overlay label={current.title} onClose={() => setOpen(null)} onPrevious={() => step(-1)} onNext={() => step(1)}>
          <div className="max-h-full w-full max-w-[900px] overflow-y-auto bg-white text-midnight">
            {current.image && (
              <div className="relative h-[min(46vh,506px)] w-full bg-midnight">
                {current.video ? (
                  <Clip key={current.video} slug={slug} slot={current.video} label={current.alt} hasVideo={hasVideo} />
                ) : (
                  <Image src={current.image} alt={current.alt} fill sizes="900px" className="object-contain" />
                )}
              </div>
            )}
            <div className="p-6 md:p-10">
              <h3 className="text-2xl font-bold tracking-tight">{current.title}</h3>
              <p className="mt-3 text-base font-light leading-relaxed text-midnight/80">{current.text}</p>
            </div>
          </div>
        </Overlay>
      )}
    </section>
  );
}
