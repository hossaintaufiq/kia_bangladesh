"use client";

import { useState } from "react";
import Image from "next/image";
import Overlay from "./Overlay";

type View = "All" | "Exterior" | "Interior";
type Props = { name: string; exterior: string[]; interior: string[] };

const FIRST = 8;

/** Photo gallery with All / Exterior / Interior filters and a popup viewer. */
export default function Gallery({ name, exterior, interior }: Props) {
  const [view, setView] = useState<View>("All");
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  const photos = [
    ...(view !== "Interior" ? exterior.map((src) => ({ src, kind: "exterior" })) : []),
    ...(view !== "Exterior" ? interior.map((src) => ({ src, kind: "interior" })) : []),
  ];
  if (!exterior.length && !interior.length) return null;

  const shown = expanded ? photos : photos.slice(0, FIRST);
  const alt = (i: number) => `Kia ${name} ${photos[i].kind}, photo ${i + 1} of ${photos.length}`;
  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  return (
    <section id="gallery" className="scroll-mt-14 bg-stone px-6 min-[375px]:px-[31px] py-24 md:px-16 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1300px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="text-[clamp(1.625rem,3.6vw,3.25rem)] font-light leading-[1.08] tracking-[-0.02em]">Gallery</h2>
          <div role="group" aria-label="Filter photos" className="flex gap-2">
            {(["All", "Exterior", "Interior"] as View[]).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => {
                  setView(v);
                  setExpanded(false);
                }}
                className={`btn btn-sm ${view === v ? "btn-dark" : "btn-outline"}`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {shown.map((p, i) => (
            <li key={p.src}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block aspect-[4/3] w-full overflow-hidden bg-white"
              >
                <Image
                  src={p.src}
                  alt={alt(i)}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.04]"
                />
              </button>
            </li>
          ))}
        </ul>

        {photos.length > FIRST && (
          <div className="mt-10 flex justify-center">
            <button type="button" onClick={() => setExpanded((e) => !e)} className="btn btn-outline">
              {expanded ? "Show Fewer Photos" : `View All ${photos.length} Photos`}
            </button>
          </div>
        )}
      </div>

      {open !== null && (
        <Overlay
          label={`Kia ${name} photo viewer`}
          onClose={() => setOpen(null)}
          onPrevious={() => step(-1)}
          onNext={() => step(1)}
        >
          <figure className="pointer-events-none flex h-full w-full max-w-[1400px] flex-col">
            <div className="relative min-h-0 flex-1">
              <Image src={photos[open].src} alt={alt(open)} fill sizes="100vw" className="object-contain" />
            </div>
            <figcaption className="pt-4 text-center text-sm text-white/70">
              {open + 1} of {photos.length}
            </figcaption>
          </figure>
        </Overlay>
      )}
    </section>
  );
}
