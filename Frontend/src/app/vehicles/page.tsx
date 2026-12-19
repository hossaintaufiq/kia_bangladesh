import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/sections/Footer";
import VehiclesDirectory from "@/components/pages/VehiclesDirectory";

export const metadata: Metadata = {
  title: "Vehicles | Kia Bangladesh",
  description:
    "Explore the complete Kia Bangladesh vehicle lineup — SUVs, MPVs, Sedans and Purpose-Built Electric Vehicles with 360° views and full trim specifications.",
};

export default function VehiclesPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-[72svh] items-end overflow-hidden bg-midnight text-white">
        <Image
          src="/kia/vehicle-background.webp"
          alt="Kia Bangladesh vehicle lineup"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,20,31,0.88)_0%,rgba(5,20,31,0.25)_55%,rgba(5,20,31,0.45)_100%)]"
        />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 pt-36 md:px-12 md:pb-24">
          <p className="text-xs font-bold uppercase tracking-widest text-white/70">
            Kia Bangladesh Showroom
          </p>
          <h1 className="mt-4 max-w-4xl text-[clamp(3rem,8vw,7.5rem)] font-light leading-[0.95] tracking-[-0.035em]">
            Choose how you move
          </h1>
          <p className="mt-6 max-w-2xl text-[clamp(1.1rem,1.8vw,1.5rem)] font-light leading-relaxed text-white/85">
            From city-smart SUVs and three-row family MPVs to sleek fastback
            sedans and all-electric PBVs — explore every model in detail.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/test-drive" className="btn btn-light">
              Book a test drive
            </Link>
            <Link href="#compare" className="btn btn-dark border border-white/30">
              Compare models
            </Link>
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
        <VehiclesDirectory />
      </Suspense>

      <Footer />
    </main>
  );
}
