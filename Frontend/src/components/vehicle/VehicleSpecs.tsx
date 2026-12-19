"use client";

import { useState } from "react";
import Image from "next/image";
import Spin360 from "./Spin360";
import CompareTrimsModal from "./CompareTrimsModal";
import { vehicleAssets } from "@/data/vehicles/assets";
import type { VehicleColour, VehicleSpecs } from "@/data/vehicles/types";

type Props = {
  slug: string;
  name: string;
  coloursTitle: string;
  colours: readonly VehicleColour[];
  frames: number;
  zoom?: number;
  cabinAlt: string;
  specs: VehicleSpecs;
};

/** Returns true if a hex colour is visually light so checkmarks stay high-contrast. */
function isLightHex(hex: string): boolean {
  const clean = hex.replace("#", "").trim();
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.68;
}

const DEFAULT_DISCLAIMER =
  "Disclaimer: The product shown in the visual is for representation purposes only. Colour, features, and specifications of actual product may vary by market. Please check with your local Kia Bangladesh showroom for more details.";

type AccordionId =
  | "highlights"
  | "color"
  | "dimensions"
  | "powertrain"
  | "exterior"
  | "interior"
  | "safety"
  | "convenience"
  | "infotainment";

export default function VehicleSpecs({
  slug,
  name,
  coloursTitle,
  colours,
  frames,
  zoom,
  cabinAlt,
  specs,
}: Props) {
  const assets = vehicleAssets(slug);
  const [trimIndex, setTrimIndex] = useState(0);
  const [colourIndex, setColourIndex] = useState(0);
  const [interiorIndex, setInteriorIndex] = useState(0);
  const [view, setView] = useState<"exterior" | "interior">("exterior");
  const [interiorZoom, setInteriorZoom] = useState(1);
  const [compareOpen, setCompareOpen] = useState(false);
  const [openAccordions, setOpenAccordions] = useState<Record<AccordionId, boolean>>({
    highlights: true,
    color: false,
    dimensions: false,
    powertrain: false,
    exterior: false,
    interior: false,
    safety: false,
    convenience: false,
    infotainment: false,
  });

  const activeTrim = specs.trims[trimIndex] ?? specs.trims[0];
  const activeColour = colours[colourIndex] ?? colours[0];
  const activeInterior =
    activeTrim.interiorColors[interiorIndex] ?? activeTrim.interiorColors[0];

  const selectTrim = (idx: number) => {
    setTrimIndex(idx);
    setInteriorIndex(0);
  };

  const toggleAccordion = (id: AccordionId) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const accordionSections: {
    id: AccordionId;
    title: string;
    render: () => React.ReactNode;
  }[] = [
    {
      id: "highlights",
      title: "Highlights",
      render: () => (
        <div>
          <h4 className="text-sm font-bold text-midnight">Features</h4>
          <ul className="mt-4 space-y-2.5 text-[15px] font-light leading-relaxed text-midnight/85">
            {activeTrim.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "color",
      title: "Color",
      render: () => (
        <div className="space-y-8">
          <div>
            <h4 className="text-sm font-bold text-midnight">Exterior</h4>
            <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {activeTrim.exteriorColors.map((c) => {
                const matchIdx = colours.findIndex(
                  (vc) => vc.name.toLowerCase() === c.name.toLowerCase(),
                );
                return (
                  <li key={c.name} className="flex items-center gap-3">
                    <button
                      type="button"
                      disabled={matchIdx === -1}
                      onClick={() => {
                        if (matchIdx !== -1) {
                          setColourIndex(matchIdx);
                          setView("exterior");
                        }
                      }}
                      className={`flex items-center gap-3 text-left ${
                        matchIdx !== -1 ? "hover:underline" : "cursor-default"
                      }`}
                    >
                      <span
                        className="inline-block h-7 w-7 shrink-0 rounded-full border border-midnight/20"
                        style={{ background: c.swatch }}
                        aria-hidden
                      />
                      <span className="text-sm font-light text-midnight/85">{c.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {activeTrim.interiorColors.length > 0 && (
            <div>
              <h4 className="text-sm font-bold text-midnight">Interior</h4>
              <ul className="mt-4 flex flex-wrap gap-6">
                {activeTrim.interiorColors.map((c) => (
                  <li key={c.name} className="flex items-center gap-3">
                    <span
                      className="inline-block h-7 w-7 shrink-0 rounded-full border border-midnight/20"
                      style={{ background: c.swatch }}
                      aria-hidden
                    />
                    <span className="text-sm font-light text-midnight/85">{c.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ),
    },
    {
      id: "dimensions",
      title: "Dimensions",
      render: () => (
        <div>
          <h4 className="text-sm font-bold text-midnight">Measurements</h4>
          <dl className="mt-4 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {activeTrim.dimensions.map((d) => (
              <div key={d.label} className="border-b border-midnight/10 pb-3">
                <dt className="text-xs font-normal text-ash">{d.label}</dt>
                <dd className="mt-1 text-xl font-bold tracking-tight text-midnight">
                  {d.value}
                </dd>
                {d.note && (
                  <p className="mt-1 text-xs font-light text-ash">{d.note}</p>
                )}
              </div>
            ))}
          </dl>
        </div>
      ),
    },
    {
      id: "powertrain",
      title: "Powertrain",
      render: () => (
        <div>
          <h4 className="text-sm font-bold text-midnight">Engine &amp; Transmission</h4>
          <ul className="mt-4 grid gap-x-10 gap-y-2.5 text-[15px] font-light leading-relaxed text-midnight/85 md:grid-cols-2">
            {activeTrim.powertrain.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "exterior",
      title: "Exterior",
      render: () => (
        <div>
          <h4 className="text-sm font-bold text-midnight">Features</h4>
          <ul className="mt-4 grid gap-x-10 gap-y-2.5 text-[15px] font-light leading-relaxed text-midnight/85 md:grid-cols-2">
            {activeTrim.exterior.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "interior",
      title: "Interior",
      render: () => (
        <div>
          <h4 className="text-sm font-bold text-midnight">Features</h4>
          <ul className="mt-4 grid gap-x-10 gap-y-2.5 text-[15px] font-light leading-relaxed text-midnight/85 md:grid-cols-2">
            {activeTrim.interior.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "safety",
      title: "Safety",
      render: () => (
        <div>
          <h4 className="text-sm font-bold text-midnight">Features</h4>
          <ul className="mt-4 grid gap-x-10 gap-y-2.5 text-[15px] font-light leading-relaxed text-midnight/85 md:grid-cols-2">
            {activeTrim.safety.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "convenience",
      title: "Convenience",
      render: () => (
        <div>
          <h4 className="text-sm font-bold text-midnight">Features</h4>
          <ul className="mt-4 grid gap-x-10 gap-y-2.5 text-[15px] font-light leading-relaxed text-midnight/85 md:grid-cols-2">
            {activeTrim.convenience.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: "infotainment",
      title: "Infotainment & Technology",
      render: () => (
        <div>
          <h4 className="text-sm font-bold text-midnight">Features</h4>
          <ul className="mt-4 grid gap-x-10 gap-y-2.5 text-[15px] font-light leading-relaxed text-midnight/85 md:grid-cols-2">
            {activeTrim.infotainment.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ),
    },
  ];

  return (
    <section
      id="specifications"
      aria-label={`Kia ${name} 360 view and specifications`}
      className="bg-white px-6 py-24 md:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-[1300px]">
        {/* Top trim navigation bar */}
        <div className="flex flex-col gap-4 border-b border-midnight/15 pb-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-sm font-bold tracking-tight text-ash">{coloursTitle}</p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div
              role="tablist"
              aria-label={`Kia ${name} trims`}
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              {specs.trims.map((trim, idx) => {
                const selected = idx === trimIndex;
                return (
                  <button
                    key={trim.name}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => selectTrim(idx)}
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
                    {trim.name}
                  </button>
                );
              })}
            </div>

            {specs.trims.length > 1 && (
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="border-b border-midnight pb-0.5 text-sm font-bold text-midnight transition-opacity hover:opacity-70"
              >
                Compare Trims
              </button>
            )}
          </div>
        </div>

        {/* Specifications Heading + Exterior / Interior toggle */}
        <div className="mt-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-midnight">
              Kia {name} Specifications
            </h2>
            <p className="mt-2 text-base font-light text-ash">
              Selected Trim:{" "}
              <span className="font-bold text-midnight">{activeTrim.name}</span>
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Vehicle view mode"
            className="flex items-center gap-6 self-start sm:self-end"
          >
            {(["exterior", "interior"] as const).map((mode) => {
              const active = view === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setView(mode);
                    setInteriorZoom(1);
                  }}
                  className={`relative pt-2 text-sm capitalize transition-colors ${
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
                  {mode}
                </button>
              );
            })}
          </div>
        </div>

        {/* 360° Exterior Viewer or Interior Cabin View */}
        <div className="mt-8">
          {view === "exterior" ? (
            <div className="mx-auto max-w-[1060px]">
              <Spin360
                folder={assets.frames(activeColour.key)}
                still={assets.frame(activeColour.key, 1)}
                frames={frames}
                zoom={zoom}
                warm={
                  frames > 1
                    ? colours
                        .filter((_, n) => n !== colourIndex)
                        .map((c) => assets.frames(c.key))
                    : undefined
                }
                alt={`Kia ${name} in ${activeColour.name}`}
              />
            </div>
          ) : (
            <div className="relative mx-auto aspect-[16/9] max-w-[1060px] overflow-hidden bg-midnight">
              <div
                className="relative h-full w-full transition-transform duration-500 ease-premium"
                style={{ transform: `scale(${interiorZoom})` }}
              >
                <Image
                  src={assets.image("cabin")}
                  alt={cabinAlt}
                  fill
                  sizes="(min-width: 1280px) 1060px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute left-4 top-4 flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Zoom in interior"
                  onClick={() => setInteriorZoom((z) => Math.min(1.6, +(z + 0.2).toFixed(1)))}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-midnight/75 text-base font-bold text-white backdrop-blur transition-opacity hover:opacity-85"
                >
                  +
                </button>
                <button
                  type="button"
                  aria-label="Zoom out interior"
                  onClick={() => setInteriorZoom((z) => Math.max(1, +(z - 0.2).toFixed(1)))}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-midnight/75 text-base font-bold text-white backdrop-blur transition-opacity hover:opacity-85"
                >
                  −
                </button>
              </div>
              {activeInterior && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight/75 to-transparent px-6 py-4 text-sm font-light text-white">
                  {activeInterior.name}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Exterior Colour & Interior Swatch Bar (directly under 360° simulation) */}
        <div className="mt-10 flex flex-col justify-between gap-8 border-t border-midnight/10 pt-8 md:flex-row md:items-start">
          {/* Exterior Colours */}
          <div>
            <p className="text-sm text-ash">
              Colour:{" "}
              <span className="font-bold text-midnight">{activeColour.name}</span>
            </p>
            <div
              role="radiogroup"
              aria-label="Exterior colour"
              className="mt-4 flex flex-wrap items-center gap-3"
            >
              {colours.map((c, idx) => {
                const selected = idx === colourIndex;
                const light = isLightHex(c.swatch);
                return (
                  <button
                    key={c.key}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={c.name}
                    title={c.name}
                    onClick={() => {
                      setColourIndex(idx);
                      setView("exterior");
                    }}
                    className={`relative flex h-9 w-9 items-center justify-center rounded-full border border-midnight/20 transition-[transform,box-shadow] duration-300 ease-premium hover:scale-110 ${
                      selected ? "shadow-[0_0_0_2px_#fff,0_0_0_3.5px_#05141f]" : ""
                    }`}
                    style={{ background: c.swatch }}
                  >
                    {selected && (
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke={light ? "#05141f" : "#ffffff"}
                        strokeWidth="2.2"
                        className="h-4 w-4"
                        aria-hidden
                      >
                        <path
                          d="M3.5 8.5L6.5 11.5L12.5 4.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interior Colour */}
          {activeTrim.interiorColors.length > 0 && (
            <div className="md:text-right">
              <p className="text-sm text-ash">
                Interior:{" "}
                <span className="font-bold text-midnight">
                  {activeInterior?.name}
                </span>
              </p>
              <div
                role="radiogroup"
                aria-label="Interior theme"
                className="mt-4 flex flex-wrap items-center gap-3 md:justify-end"
              >
                {activeTrim.interiorColors.map((ic, idx) => {
                  const selected = idx === interiorIndex;
                  const light = isLightHex(ic.swatch);
                  return (
                    <button
                      key={ic.name}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      aria-label={ic.name}
                      title={ic.name}
                      onClick={() => setInteriorIndex(idx)}
                      className={`relative flex h-9 w-9 items-center justify-center rounded-full border border-midnight/20 transition-[transform,box-shadow] duration-300 ease-premium hover:scale-110 ${
                        selected ? "shadow-[0_0_0_2px_#fff,0_0_0_3.5px_#05141f]" : ""
                      }`}
                      style={{ background: ic.swatch }}
                    >
                      {selected && (
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke={light ? "#05141f" : "#ffffff"}
                          strokeWidth="2.2"
                          className="h-4 w-4"
                          aria-hidden
                        >
                          <path
                            d="M3.5 8.5L6.5 11.5L12.5 4.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Key Dimensions Strip (Overall Length, Overall Width, Overall Height) */}
        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-midnight/10 pt-10 sm:grid-cols-3">
          <div>
            <p className="text-sm font-normal text-ash">Overall Length</p>
            <p className="mt-1.5 text-[clamp(1.75rem,2.6vw,2.4rem)] font-bold leading-none tracking-tight text-midnight">
              {activeTrim.summary.length}
            </p>
          </div>
          <div>
            <p className="text-sm font-normal text-ash">Overall Width</p>
            <p className="mt-1.5 text-[clamp(1.75rem,2.6vw,2.4rem)] font-bold leading-none tracking-tight text-midnight">
              {activeTrim.summary.width}
            </p>
          </div>
          <div>
            <p className="text-sm font-normal text-ash">Overall Height</p>
            <p className="mt-1.5 text-[clamp(1.75rem,2.6vw,2.4rem)] font-bold leading-none tracking-tight text-midnight">
              {activeTrim.summary.height}
            </p>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-10 flex items-start gap-2 text-xs font-light leading-relaxed text-ash">
          <span
            aria-hidden
            className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-midnight/35 text-[10px] font-bold text-midnight/70"
          >
            i
          </span>
          <span>{specs.disclaimer || DEFAULT_DISCLAIMER}</span>
        </p>

        {/* 9 Expandable Specification Accordions */}
        <div className="mt-10 border-t border-midnight/15">
          {accordionSections.map((sec) => {
            const isOpen = openAccordions[sec.id];
            return (
              <div key={sec.id} className="border-b border-midnight/15">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`spec-panel-${sec.id}`}
                  onClick={() => toggleAccordion(sec.id)}
                  className="flex w-full items-center justify-between py-6 text-left transition-colors hover:text-midnight/75"
                >
                  <span className="text-[clamp(1.25rem,1.9vw,1.65rem)] font-bold tracking-tight text-midnight">
                    {sec.title}
                  </span>
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    className={`h-5 w-5 shrink-0 text-midnight transition-transform duration-300 ease-premium ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden
                  >
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <div
                  id={`spec-panel-${sec.id}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-premium ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-midnight/85 pb-8 pt-6">
                      {sec.render()}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Compare Trims full-screen modal */}
      <CompareTrimsModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        vehicleName={name}
        trims={specs.trims}
        activeTrimIndex={trimIndex}
      />
    </section>
  );
}
