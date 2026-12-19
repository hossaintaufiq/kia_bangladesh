import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Footer from "@/components/sections/Footer";
import TestDriveBooking from "@/components/pages/TestDriveBooking";

export const metadata: Metadata = {
  title: "Book a Test Drive | Kia Bangladesh",
  description:
    "Schedule your Kia test drive at Kia Bangladesh's flagship Tejgaon showroom in Dhaka — choose from Seltos, Sonet, Sportage, Sorento, Carens, Carens Clavis, Cerato or PV5.",
};

export default function TestDrivePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative flex min-h-[56svh] items-end overflow-hidden bg-midnight text-white">
        <Image
          src="/vehicles/sportage/images/hero.webp"
          alt="Book a Kia Bangladesh test drive"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,20,31,0.92)_0%,rgba(5,20,31,0.35)_55%,rgba(5,20,31,0.55)_100%)]"
        />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-14 pt-36 md:px-12 md:pb-20">
          <p className="text-xs font-bold uppercase tracking-widest text-white/70">
            Kia Bangladesh · Tejgaon Flagship Showroom
          </p>
          <h1 className="mt-4 text-[clamp(3rem,7.5vw,6.8rem)] font-light leading-[0.95] tracking-[-0.035em]">
            Drive it yourself
          </h1>
          <p className="mt-5 max-w-2xl text-[clamp(1.05rem,1.7vw,1.4rem)] font-light leading-relaxed text-white/85">
            Select your preferred Kia model and time slot — our product
            specialists in Dhaka will have the vehicle ready for your drive.
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="min-h-[60vh] bg-white" />}>
        <TestDriveBooking />
      </Suspense>

      <Footer />
    </main>
  );
}
