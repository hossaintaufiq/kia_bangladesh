"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { MenuVehicle } from "./Header";

const CATEGORIES = ["SUV", "MPV", "Sedan", "PBV"] as const;

type Props = {
  vehicles: MenuVehicle[];
  /** Slug of the vehicle page being viewed, so the menu opens on that car. */
  current?: string;
  onNavigate: () => void;
};

/** Desktop Vehicles menu: one large picture that follows the hovered or focused name. */
export default function VehiclesMenu({ vehicles, current, onNavigate }: Props) {
  const [slug, setSlug] = useState(current);
  const active = vehicles.find((v) => v.slug === slug) ?? vehicles[0];
  if (!active) return null;

  return (
    <div className="mx-auto grid max-w-[1600px] grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 px-12 py-10">
      {/* Left: the picture. The names are the accessible links, so this one is skipped. */}
      <Link
        href={`/vehicles/${active.slug}`}
        onClick={onNavigate}
        tabIndex={-1}
        aria-hidden
        className="flex flex-col justify-center border-r border-midnight/10 pr-12"
      >
        <div className="relative aspect-480/194 w-full">
          {vehicles.map((v) => (
            <Image
              key={v.slug}
              src={v.image}
              alt=""
              fill
              loading="eager"
              sizes="480px"
              className={`object-contain transition-opacity duration-300 ease-premium ${
                v.slug === active.slug ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
        <p className="mt-5 text-center text-2xl font-bold tracking-tight">{active.name}</p>
        <p className="mt-1 text-center text-sm font-light text-ash">{active.category}</p>
      </Link>

      {/* Right: categories across the top, model names underneath */}
      <div className="flex flex-col">
        <div className="grid grid-cols-4 gap-8">
          {CATEGORIES.map((category) => {
            const items = vehicles.filter((v) => v.category === category);
            if (items.length === 0) return null;
            return (
              <div key={category}>
                <p className="border-b border-midnight/15 pb-3 text-[12px] font-bold uppercase tracking-wider text-ash">
                  {category}
                </p>
                <ul className="mt-3">
                  {items.map((v) => (
                    <li key={v.slug}>
                      <Link
                        href={`/vehicles/${v.slug}`}
                        onClick={onNavigate}
                        onMouseEnter={() => setSlug(v.slug)}
                        onFocus={() => setSlug(v.slug)}
                        className={`block py-2 text-[17px] transition-colors ${
                          v.slug === active.slug
                            ? "font-bold text-midnight underline decoration-kia-red decoration-2 underline-offset-8"
                            : "font-normal text-midnight/65"
                        }`}
                      >
                        {v.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <Link
          href="/vehicles"
          onClick={onNavigate}
          className="link-draw mt-auto self-end pb-0.5 text-sm font-bold text-midnight"
        >
          View all vehicles &amp; compare →
        </Link>
      </div>
    </div>
  );
}
