"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { VEHICLES } from "@/data/vehicles";
import { vehicleAssets } from "@/data/vehicles/assets";
import { KIA_BD } from "@/data/kia-bd";

const TIME_SLOTS = [
  "10:30 AM – 12:00 PM",
  "12:00 PM – 02:00 PM",
  "03:00 PM – 05:00 PM",
  "05:00 PM – 06:30 PM",
] as const;

export default function TestDriveBooking() {
  const searchParams = useSearchParams();
  const requested = searchParams.get("model");
  const initialSlug =
    VEHICLES.find((v) => v.slug === requested)?.slug ?? VEHICLES[0].slug;

  const [slug, setSlug] = useState(initialSlug);
  const [trim, setTrim] = useState("");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState<string>(TIME_SLOTS[0]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  const selectedVehicle =
    VEHICLES.find((v) => v.slug === slug) ?? VEHICLES[0];
  const assets = vehicleAssets(selectedVehicle.slug);
  const activeTrimName =
    trim && selectedVehicle.specs.trims.some((t) => t.name === trim)
      ? trim
      : selectedVehicle.specs.trims[0]?.name ?? "";

  const handleModelChange = (nextSlug: string) => {
    setSlug(nextSlug);
    const nextV = VEHICLES.find((v) => v.slug === nextSlug);
    setTrim(nextV?.specs.trims[0]?.name ?? "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/leads/test-drive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vehicleSlug: selectedVehicle.slug,
          vehicleName: selectedVehicle.name,
          trimName: activeTrimName,
          preferredDate: date,
          timeSlot: slot,
          customerName: name,
          phone,
          email,
        }),
      });
      const data = await res.json();
      if (res.ok && data.referenceCode) {
        setBookingRef(data.referenceCode);
      } else {
        setSubmitError(data.error || "Unable to submit request. Please try again.");
      }
    } catch {
      setSubmitError("Network error. Please call +88 01319 887 711.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-white px-6 py-20 md:px-12 lg:py-28">
      <div className="mx-auto grid max-w-[1600px] gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Live Selected Vehicle Preview */}
        <div className="space-y-8 lg:col-span-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-midnight">
            <Image
              src={assets.image("hero")}
              alt={selectedVehicle.heroAlt}
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-white/75">
                {selectedVehicle.category}
              </p>
              <h2 className="mt-1 text-3xl font-light tracking-tight">
                Kia {selectedVehicle.name}
              </h2>
              <p className="mt-1 text-sm font-light text-white/80">
                {selectedVehicle.tagline}
              </p>
            </div>
          </div>

          <div className="border-t border-midnight/15 pt-6">
            <p className="text-xs font-bold uppercase tracking-widest text-ash">
              Flagship Test Drive Location
            </p>
            <h3 className="mt-2 text-xl font-bold text-midnight">
              Kia Bangladesh — {KIA_BD.distributor}
            </h3>
            <p className="mt-2 text-base font-light leading-relaxed text-midnight/80">
              {KIA_BD.address}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a
                href={KIA_BD.primaryPhoneHref}
                className="font-bold text-midnight underline"
              >
                {KIA_BD.primaryPhone}
              </a>
              <a
                href={`mailto:${KIA_BD.email}`}
                className="font-light text-ash hover:text-midnight"
              >
                {KIA_BD.email}
              </a>
            </div>
            <div className="mt-5">
              <Link
                href={`/vehicles/${selectedVehicle.slug}#specifications`}
                className="link-draw pb-0.5 text-sm font-bold text-midnight"
              >
                View full Kia {selectedVehicle.name} specifications →
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Booking Form */}
        <div className="lg:col-span-7">
          {bookingRef ? (
            <div className="border-t-2 border-kia-red bg-stone p-8 md:p-14">
              <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
                Test Drive Reserved
              </p>
              <h2 className="mt-3 text-4xl font-light tracking-tight text-midnight">
                We look forward to welcoming you, {name}
              </h2>
              <p className="mt-4 text-lg font-light leading-relaxed text-midnight/80">
                Your test drive request for the{" "}
                <strong className="font-bold text-midnight">
                  Kia {selectedVehicle.name} ({activeTrimName})
                </strong>{" "}
                on <strong className="font-bold text-midnight">{date}</strong> (
                {slot}) has been recorded with reference{" "}
                <strong className="font-bold text-midnight">
                  {bookingRef}
                </strong>
                .
              </p>
              <p className="mt-4 text-sm font-light text-ash">
                A Kia Bangladesh product specialist at our Tejgaon Flagship
                Showroom will call you on {phone} to confirm vehicle
                availability. Please bring a valid Bangladesh driving licence.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/vehicles/${selectedVehicle.slug}`}
                  className="btn btn-dark"
                >
                  Back to Kia {selectedVehicle.name}
                </Link>
                <button
                  type="button"
                  onClick={() => setBookingRef(null)}
                  className="btn btn-light border border-midnight/25"
                >
                  Book another model
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-7 border border-midnight/15 bg-white p-8 md:p-12"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-ash">
                  Step 1 · Choose Your Kia
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {VEHICLES.map((v) => {
                    const active = v.slug === selectedVehicle.slug;
                    return (
                      <button
                        key={v.slug}
                        type="button"
                        onClick={() => handleModelChange(v.slug)}
                        className={`border px-3 py-3 text-left transition-colors ${
                          active
                            ? "border-midnight bg-midnight text-white"
                            : "border-midnight/20 bg-white text-midnight hover:border-midnight"
                        }`}
                      >
                        <span
                          className={`block text-[10px] font-bold uppercase tracking-wider ${
                            active ? "text-white/70" : "text-ash"
                          }`}
                        >
                          {v.category}
                        </span>
                        <span className="mt-0.5 block text-sm font-bold">
                          {v.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="td-trim"
                    className="block text-xs font-bold uppercase tracking-wider text-ash"
                  >
                    Preferred Trim
                  </label>
                  <select
                    id="td-trim"
                    value={activeTrimName}
                    onChange={(e) => setTrim(e.target.value)}
                    className="mt-2 w-full border border-midnight/20 bg-white px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
                  >
                    {selectedVehicle.specs.trims.map((t) => (
                      <option key={t.name} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="td-slot"
                    className="block text-xs font-bold uppercase tracking-wider text-ash"
                  >
                    Preferred Time Slot
                  </label>
                  <select
                    id="td-slot"
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="mt-2 w-full border border-midnight/20 bg-white px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
                  >
                    {TIME_SLOTS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="td-date"
                    className="block text-xs font-bold uppercase tracking-wider text-ash"
                  >
                    Preferred Date *
                  </label>
                  <input
                    id="td-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-2 w-full border border-midnight/20 px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="td-name"
                    className="block text-xs font-bold uppercase tracking-wider text-ash"
                  >
                    Full Name *
                  </label>
                  <input
                    id="td-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-2 w-full border border-midnight/20 px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="td-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-ash"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="td-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+880 1XXX-XXXXXX"
                    className="mt-2 w-full border border-midnight/20 px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="td-email"
                    className="block text-xs font-bold uppercase tracking-wider text-ash"
                  >
                    Email Address *
                  </label>
                  <input
                    id="td-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full border border-midnight/20 px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
                  />
                </div>
              </div>

              {submitError && (
                <p className="border-l-4 border-kia-red bg-red-50 px-4 py-3 text-sm font-bold text-red-900">
                  {submitError}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-midnight/10 pt-6">
                <p className="text-xs font-light text-ash">
                  Valid driving licence required at the Tejgaon Flagship Showroom.
                </p>
                <button type="submit" disabled={submitting} className="btn btn-dark">
                  {submitting ? "Submitting..." : "Confirm test drive request"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
