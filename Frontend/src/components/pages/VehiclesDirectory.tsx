"use client";

import { useSite } from "@/components/SiteProvider";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { vehicleImage } from "@/lib/site-content";
import type { VehicleCategory } from "@/data/vehicles/types";

const CATEGORIES: readonly ("All" | VehicleCategory)[] = [
  "All",
  "SUV",
  "MPV",
  "Sedan",
  "PBV",
];

function parseCategory(raw: string | null): "All" | VehicleCategory {
  if (!raw) return "All";
  const match = CATEGORIES.find((c) => c.toLowerCase() === raw.toLowerCase());
  return match ?? "All";
}

export default function VehiclesDirectory() {
  const { vehicles: VEHICLES } = useSite();
  const searchParams = useSearchParams();
  const initialCat = parseCategory(searchParams.get("category"));
  const [selectedCategory, setSelectedCategory] = useState<"All" | VehicleCategory>(initialCat);
  const [compareSlugs, setCompareSlugs] = useState<[string, string, string]>([
    "seltos",
    "sportage",
    "carens-clavis",
  ]);

  const filtered = useMemo(
    () =>
      selectedCategory === "All"
        ? VEHICLES
        : VEHICLES.filter((v) => v.category === selectedCategory),
    [selectedCategory, VEHICLES],
  );

  const comparedVehicles = compareSlugs.map(
    (slug) => VEHICLES.find((v) => v.slug === slug) ?? VEHICLES[0],
  );

  const updateCompare = (slot: 0 | 1 | 2, slug: string) => {
    setCompareSlugs((prev) => {
      const next: [string, string, string] = [...prev];
      next[slot] = slug;
      return next;
    });
  };

  return (
    <>
      {/* Category Filter + Vehicle Lineup Grid */}
      <section className="bg-white px-6 min-[375px]:px-[31px] py-20 md:px-16 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1600px]">
          {/* Category Tabs */}
          <div className="flex flex-col justify-between gap-6 border-b border-midnight/15 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-ash">
                Kia Bangladesh Lineup
              </p>
              <h2 className="mt-2 text-[clamp(1.625rem,3.6vw,3.4rem)] font-light leading-[1.06] tracking-[-0.02em]">
                {selectedCategory === "All"
                  ? "Every Kia model in one place"
                  : `${selectedCategory} lineup`}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter vehicles by category"
              className="flex flex-wrap items-center gap-x-7 gap-y-2"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                const count =
                  cat === "All"
                    ? VEHICLES.length
                    : VEHICLES.filter((v) => v.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative pt-2 text-sm transition-colors ${
                      active
                        ? "font-bold text-midnight"
                        : "font-normal text-midnight/55 hover:text-midnight"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`absolute inset-x-0 top-0 h-[2px] transition-opacity ${
                        active ? "bg-kia-red opacity-100" : "opacity-0"
                      }`}
                    />
                    {cat}{" "}
                    <span className="text-xs font-normal text-ash">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vehicles Grid */}
          <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((v) => {
              const baseTrim = v.specs.trims[0];
              return (
                <article
                  key={v.slug}
                  className="group flex flex-col border-b border-midnight/15 pb-8"
                >
                  <Link
                    href={`/vehicles/${v.slug}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-midnight"
                  >
                    <Image
                      src={vehicleImage(v, "hero")}
                      alt={v.heroAlt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1100ms] ease-premium group-hover:scale-105"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-midnight/60 via-transparent to-transparent"
                    />
                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-midnight">
                        {v.category}
                      </span>
                      {v.colours.frames > 1 && (
                        <span className="rounded-full bg-midnight/80 px-3 py-1 text-[11px] font-bold text-white backdrop-blur">
                          360°
                        </span>
                      )}
                    </div>
                  </Link>

                  <div className="mt-6 flex flex-1 flex-col">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-3xl font-light tracking-tight text-midnight">
                        <Link
                          href={`/vehicles/${v.slug}`}
                          className="hover:underline"
                        >
                          Kia {v.name}
                        </Link>
                      </h3>
                      <span className="text-xs font-bold text-ash">
                        {v.specs.trims.length}{" "}
                        {v.specs.trims.length === 1 ? "Trim" : "Trims"}
                      </span>
                    </div>

                    <p className="mt-2 text-base font-light leading-relaxed text-midnight/75">
                      {v.tagline}
                    </p>

                    {baseTrim && (
                      <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-midnight/10 pt-4 text-xs">
                        <div>
                          <dt className="text-ash">Length</dt>
                          <dd className="mt-0.5 font-bold text-midnight">
                            {baseTrim.summary.length}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-ash">Width</dt>
                          <dd className="mt-0.5 font-bold text-midnight">
                            {baseTrim.summary.width}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-ash">Height</dt>
                          <dd className="mt-0.5 font-bold text-midnight">
                            {baseTrim.summary.height}
                          </dd>
                        </div>
                      </dl>
                    )}

                    <div className="mt-6 flex flex-wrap items-center gap-4 pt-2">
                      <Link
                        href={`/vehicles/${v.slug}`}
                        className="btn btn-sm btn-dark"
                      >
                        Explore {v.name}
                      </Link>
                      <Link
                        href={`/vehicles/${v.slug}#specifications`}
                        className="link-draw pb-0.5 text-sm font-bold text-midnight"
                      >
                        Specs &amp; 360°
                      </Link>
                      <Link
                        href={`/test-drive?model=${v.slug}`}
                        className="link-draw pb-0.5 text-sm font-normal text-ash hover:text-midnight"
                      >
                        Test drive
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Side-by-Side Model Comparison */}
      <section id="compare" className="bg-stone px-6 min-[375px]:px-[31px] py-24 md:px-16 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-[1600px]">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-ash">
              Side-by-Side
            </p>
            <h2 className="mt-2 text-[clamp(1.625rem,3.6vw,3.4rem)] font-light leading-[1.06] tracking-[-0.02em]">
              Compare Kia models
            </h2>
            <p className="mt-4 text-lg font-light text-midnight/75">
              Select up to three Kia Bangladesh vehicles to compare proportions,
              trims, powertrains and headline features.
            </p>
          </div>

          <div className="mt-12 overflow-x-auto bg-white py-4 md:p-10">
            <div className="min-w-[560px] md:min-w-[720px]">
              {/* Model Pickers */}
              <div className="grid grid-cols-[96px_repeat(3,minmax(0,1fr))] gap-3 md:grid-cols-[180px_repeat(3,minmax(0,1fr))] md:gap-6 border-b border-midnight/15 pb-8">
                <div className="sticky left-0 z-10 flex items-end self-stretch bg-white pl-4 text-xs md:static md:pl-0 font-bold uppercase tracking-wider text-ash">
                  Select Models
                </div>
                {comparedVehicles.map((v, idx) => {
                  return (
                    <div key={idx} className="space-y-4">
                      <select
                        aria-label={`Select model ${idx + 1} to compare`}
                        value={v.slug}
                        onChange={(e) =>
                          updateCompare(idx as 0 | 1 | 2, e.target.value)
                        }
                        className="w-full border border-midnight/20 bg-white px-3 py-2.5 text-sm font-bold text-midnight focus:border-midnight focus:outline-none"
                      >
                        {VEHICLES.map((opt) => (
                          <option key={opt.slug} value={opt.slug}>
                            Kia {opt.name} ({opt.category})
                          </option>
                        ))}
                      </select>

                      <Link
                        href={`/vehicles/${v.slug}`}
                        className="relative flex h-[110px] items-center justify-center bg-stone/60 p-3"
                      >
                        <Image
                          src={vehicleImage(v, "nav")}
                          alt={`Kia ${v.name}`}
                          width={220}
                          height={96}
                          className="max-h-[92px] w-auto object-contain"
                        />
                      </Link>
                    </div>
                  );
                })}
              </div>

              {/* Comparison Rows */}
              {[
                {
                  label: "Category",
                  render: (v: (typeof VEHICLES)[number]) => v.category,
                },
                {
                  label: "Overall Length",
                  render: (v: (typeof VEHICLES)[number]) =>
                    v.specs.trims[0]?.summary.length ?? "—",
                },
                {
                  label: "Overall Width",
                  render: (v: (typeof VEHICLES)[number]) =>
                    v.specs.trims[0]?.summary.width ?? "—",
                },
                {
                  label: "Overall Height",
                  render: (v: (typeof VEHICLES)[number]) =>
                    v.specs.trims[0]?.summary.height ?? "—",
                },
                {
                  label: "Wheelbase",
                  render: (v: (typeof VEHICLES)[number]) =>
                    v.specs.trims[0]?.dimensions.find((d) =>
                      /wheelbase/i.test(d.label),
                    )?.value ?? "—",
                },
                {
                  label: "Available Trims",
                  render: (v: (typeof VEHICLES)[number]) =>
                    v.specs.trims.map((t) => t.name).join(" · "),
                },
                {
                  label: "Powertrain Options",
                  render: (v: (typeof VEHICLES)[number]) => {
                    const topTrim = v.specs.trims[v.specs.trims.length - 1];
                    const items = [
                      ...new Set([
                        ...(v.specs.trims[0]?.powertrain ?? []),
                        ...(topTrim?.powertrain ?? []),
                      ]),
                    ];
                    return items.slice(0, 3).join(" / ") || "—";
                  },
                },
                {
                  label: "Flagship Highlights",
                  render: (v: (typeof VEHICLES)[number]) => {
                    const topTrim = v.specs.trims[v.specs.trims.length - 1];
                    return (
                      <ul className="space-y-1.5 text-xs font-light leading-relaxed text-midnight/80">
                        {(topTrim?.highlights ?? []).slice(0, 4).map((h) => (
                          <li key={h}>• {h}</li>
                        ))}
                      </ul>
                    );
                  },
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[96px_repeat(3,minmax(0,1fr))] gap-3 md:grid-cols-[180px_repeat(3,minmax(0,1fr))] md:gap-6 border-b border-midnight/10 py-5 text-sm"
                >
                  <div className="sticky left-0 z-10 bg-white pl-4 font-bold md:static md:pl-0 text-midnight/80">{row.label}</div>
                  {comparedVehicles.map((v, idx) => (
                    <div key={`${row.label}-${idx}`} className="text-midnight">
                      {row.render(v)}
                    </div>
                  ))}
                </div>
              ))}

              <div className="mt-8 grid grid-cols-[96px_repeat(3,minmax(0,1fr))] gap-3 md:grid-cols-[180px_repeat(3,minmax(0,1fr))] md:gap-6">
                <div className="sticky left-0 z-10 bg-white md:static" />
                {comparedVehicles.map((v, idx) => (
                  <div key={idx} className="flex flex-wrap gap-3">
                    <Link
                      href={`/vehicles/${v.slug}#specifications`}
                      className="btn btn-sm btn-dark"
                    >
                      Full Specs
                    </Link>
                    <Link
                      href={`/test-drive?model=${v.slug}`}
                      className="link-draw self-center pb-0.5 text-sm font-bold text-midnight"
                    >
                      Test drive
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
