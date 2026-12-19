"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { vehicleAssets, type VideoSlot } from "@/data/vehicles/assets";

type Props = { slug: string; slot: VideoSlot; label: string; hasVideo?: boolean };

/**
 * Silent looping clip that fills its (relatively positioned) parent.
 * It only loads and plays while on screen, which saves data and battery on
 * phones, and it stays on its poster image for visitors who prefer reduced motion
 * or when a vehicle uses still showroom photography instead of .mp4 clips.
 */
export default function Clip({ slug, slot, label, hasVideo = true }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const assets = vehicleAssets(slug);

  useEffect(() => {
    if (!hasVideo) return;
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [hasVideo]);

  if (!hasVideo) {
    return (
      <Image
        src={assets.poster(slot)}
        alt={label}
        fill
        sizes="(min-width: 1024px) 80vw, 100vw"
        className="object-cover"
      />
    );
  }

  return (
    <video
      ref={ref}
      className="absolute inset-0 h-full w-full object-cover"
      src={assets.video(slot)}
      poster={assets.poster(slot)}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}
