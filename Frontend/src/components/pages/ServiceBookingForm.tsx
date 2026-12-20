"use client";

import { useSite } from "@/components/SiteProvider";

import { useState } from "react";

const SERVICE_TYPES = [
  "Periodic Maintenance (My Convenience)",
  "Warranty Inspection & Diagnostics",
  "Kia Genuine Parts & Accessories",
  "AC, Brakes & Suspension Care",
  "Body, Paint & Detailing",
] as const;

export default function ServiceBookingForm() {
  const { vehicles: VEHICLES, company: KIA_BD } = useSite();
  const [model, setModel] = useState(VEHICLES[0].name);
  const [serviceType, setServiceType] = useState<string>(SERVICE_TYPES[0]);
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [regNo, setRegNo] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/leads/service", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          serviceType,
          preferredDate: date,
          registrationNo: regNo,
          customerName: name,
          phone,
          email,
          customerNotes: notes,
        }),
      });
      const data = await res.json();
      if (res.ok && data.referenceCode) {
        setSubmittedRef(data.referenceCode);
      } else {
        setSubmitError(data.error || "Unable to book service right now.");
      }
    } catch {
      setSubmitError("Network error. Please call +88 01319 887 711.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="border-t-2 border-kia-red bg-stone p-8 md:p-12">
        <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
          Service Request Received
        </p>
        <h3 className="mt-3 text-3xl font-light tracking-tight text-midnight">
          Thank you, {name}
        </h3>
        <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-midnight/80">
          Your service appointment request for your{" "}
          <strong className="font-bold text-midnight">Kia {model}</strong> (
          {serviceType}) at our Tejgaon Service Centre has been logged under
          reference{" "}
          <strong className="font-bold text-midnight">{submittedRef}</strong>.
        </p>
        <p className="mt-3 text-sm font-light text-ash">
          Our service advisor at {KIA_BD.distributor} will confirm your slot via{" "}
          {phone}. For immediate assistance, call{" "}
          <a
            href={KIA_BD.primaryPhoneHref}
            className="font-bold text-midnight underline"
          >
            {KIA_BD.primaryPhone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSubmittedRef(null)}
          className="btn btn-dark mt-8"
        >
          Book Another Service
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-6 border border-midnight/15 bg-white p-8 md:p-12"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label
            htmlFor="svc-model"
            className="block text-xs font-bold uppercase tracking-wider text-ash"
          >
            Kia Model
          </label>
          <select
            id="svc-model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="mt-2 w-full border border-midnight/20 bg-white px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
          >
            {VEHICLES.map((v) => (
              <option key={v.slug} value={v.name}>
                Kia {v.name}
              </option>
            ))}
            <option value="Carnival">Kia Carnival</option>
            <option value="Picanto">Kia Picanto</option>
            <option value="Optima / K5">Kia Optima / K5</option>
            <option value="Other Kia Model">Other Kia Model</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="svc-type"
            className="block text-xs font-bold uppercase tracking-wider text-ash"
          >
            Service Type
          </label>
          <select
            id="svc-type"
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="mt-2 w-full border border-midnight/20 bg-white px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
          >
            {SERVICE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="svc-name"
            className="block text-xs font-bold uppercase tracking-wider text-ash"
          >
            Full Name *
          </label>
          <input
            id="svc-name"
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
            htmlFor="svc-phone"
            className="block text-xs font-bold uppercase tracking-wider text-ash"
          >
            Phone Number *
          </label>
          <input
            id="svc-phone"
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
            htmlFor="svc-email"
            className="block text-xs font-bold uppercase tracking-wider text-ash"
          >
            Email Address
          </label>
          <input
            id="svc-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-2 w-full border border-midnight/20 px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="svc-date"
            className="block text-xs font-bold uppercase tracking-wider text-ash"
          >
            Preferred Date *
          </label>
          <input
            id="svc-date"
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-2 w-full border border-midnight/20 px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="svc-reg"
          className="block text-xs font-bold uppercase tracking-wider text-ash"
        >
          Registration Number / Chassis (Optional)
        </label>
        <input
          id="svc-reg"
          type="text"
          value={regNo}
          onChange={(e) => setRegNo(e.target.value)}
          placeholder="e.g., Dhaka Metro-Gha XX-XXXX"
          className="mt-2 w-full border border-midnight/20 px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="svc-notes"
          className="block text-xs font-bold uppercase tracking-wider text-ash"
        >
          Notes or Specific Requests
        </label>
        <textarea
          id="svc-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Current odometer reading or any specific inspection requests..."
          className="mt-2 w-full border border-midnight/20 px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
        />
      </div>

      {submitError && (
        <p className="border-l-4 border-kia-red bg-red-50 px-4 py-3 text-sm font-bold text-red-900">
          {submitError}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-xs font-light text-ash">
          Service location: {KIA_BD.shortAddress}
        </p>
        <button type="submit" disabled={submitting} className="btn btn-dark">
          {submitting ? "Submitting..." : "Request Service Appointment"}
        </button>
      </div>
    </form>
  );
}
