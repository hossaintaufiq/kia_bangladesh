"use client";

import { useSite } from "@/components/SiteProvider";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { vehicleImage } from "@/lib/site-content";

const PAGE_SIZE = 4;

export default function Lineup() {
  const { vehicles: VEHICLES } = useSite();
  const [page, setPage] = useState(0);
  const [active, setActive] = useState(0);

  const pageCount = Math.ceil(VEHICLES.length / PAGE_SIZE);
  const start = page * PAGE_SIZE;
  const visible = VEHICLES.slice(start, start + PAGE_SIZE);
  const activeIdx = active < visible.length ? active : 0;

  const goToPage = (nextPage: number, nextActive = 0) => {
    const wrapped = (nextPage + pageCount) % pageCount;
    setPage(wrapped);
    setActive(nextActive);
  };

  const selectModel = (globalIndex: number) => {
    setPage(Math.floor(globalIndex / PAGE_SIZE));
    setActive(globalIndex % PAGE_SIZE);
  };

  return (
    <section className="bg-white px-6 min-[375px]:px-[31px] pb-28 md:px-16 lg:px-12 lg:pb-44">
      <div className="mx-auto max-w-[1600px]">
        {/* Header Row */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
          <h2 className="text-[clamp(1.625rem,3.8vw,3.75rem)] font-light leading-[1.05] tracking-[-0.02em]">
            Choose how you move
          </h2>

          <div className="flex items-center gap-6">
            {pageCount > 1 && (
              <div className="flex items-center gap-2" aria-label="Vehicle slider controls">
                <button
                  type="button"
                  onClick={() => goToPage(page - 1)}
                  aria-label="Previous Kia models"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-midnight/20 text-midnight transition-colors hover:border-midnight hover:bg-midnight hover:text-white"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    className="h-4 w-4"
                    aria-hidden
                  >
                    <path
                      d="M12.5 5L7.5 10L12.5 15"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <span className="min-w-[3.2rem] text-center text-sm font-bold tabular-nums text-midnight/75">
                  0{page + 1} / 0{pageCount}
                </span>
                <button
                  type="button"
                  onClick={() => goToPage(page + 1)}
                  aria-label="Next Kia models"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-midnight/20 text-midnight transition-colors hover:border-midnight hover:bg-midnight hover:text-white"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    className="h-4 w-4"
                    aria-hidden
                  >
                    <path
                      d="M7.5 5L12.5 10L7.5 15"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            )}

            <Link
              href="/vehicles"
              className="link-draw hidden pb-1 text-lg md:inline-block"
            >
              View all vehicles
            </Link>
          </div>
        </div>

        {/* Expanding Car Model Panels */}
        <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:h-[78svh] lg:min-h-[580px] lg:max-h-[820px] lg:flex-row lg:gap-2">
          {visible.map((v, i) => {
            const on = activeIdx === i;
            return (
              <article
                key={v.slug}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                style={{ flexGrow: on ? 3.6 : 1 }}
                className="group relative aspect-[4/5] min-w-0 lg:basis-0 cursor-pointer overflow-hidden bg-midnight text-white transition-[flex-grow] duration-[900ms] ease-premium motion-reduce:transition-none lg:aspect-auto"
              >
                <Image
                  src={vehicleImage(v, "hero")}
                  alt={v.heroAlt}
                  fill
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className={`object-cover object-[50%_60%] transition-transform duration-[1400ms] ease-premium motion-reduce:transition-none ${
                    on ? "scale-100" : "scale-110"
                  }`}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-midnight/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-9">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-white/70">
                    {v.category}
                  </p>
                  <h3 className="mt-1 text-[clamp(1.65rem,2.4vw,2.6rem)] font-light leading-tight tracking-tight">
                    {v.name}
                  </h3>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-700 ease-premium motion-reduce:transition-none max-lg:!grid-rows-[1fr] max-lg:!opacity-100 ${
                      on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="mt-3 max-w-md text-lg font-light leading-relaxed text-white/85">
                        {v.tagline}
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        <Link
                          href={`/vehicles/${v.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="btn btn-light"
                        >
                          Explore {v.name}
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Quick Model Selector Strip across all 8 Kia models */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-midnight/10 pt-5">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {VEHICLES.map((v, idx) => {
              const isSelected = start + activeIdx === idx;
              return (
                <button
                  key={v.slug}
                  type="button"
                  onClick={() => selectModel(idx)}
                  className={`tap pt-2 text-sm transition-colors ${
                    isSelected
                      ? "font-bold text-midnight"
                      : "font-normal text-midnight/50 hover:text-midnight"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 top-0 h-[2px] transition-opacity ${
                      isSelected ? "bg-kia-red opacity-100" : "opacity-0"
                    }`}
                  />
                  {v.name}
                </button>
              );
            })}
          </div>

          <Link
            href="/vehicles"
            className="tap link-draw pb-0.5 text-sm font-bold text-midnight md:hidden"
          >
            View all vehicles →
          </Link>
        </div>
      </div>
    </section>
  );
}
