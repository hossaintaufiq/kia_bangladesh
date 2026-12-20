"use client";

import { useSite } from "@/components/SiteProvider";

import { useState } from "react";

const TOPICS = [
  "Sales & Vehicle Pricing Inquiry",
  "Corporate, Government & Fleet Bulk Order",
  "Showroom Visit & Consultation",
  "Service & Genuine Parts Support",
  "General Inquiry",
] as const;

export default function ContactForm() {
  const { company: KIA_BD } = useSite();
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [sentRef, setSentRef] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/leads/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, name, email, phone, message }),
      });
      const data = await res.json();
      if (res.ok && data.referenceCode) {
        setSentRef(data.referenceCode);
      } else {
        setSubmitError(data.error || "Unable to send inquiry right now.");
      }
    } catch {
      setSubmitError("Network error. Please email kiabd@mnubd.com.");
    } finally {
      setSubmitting(false);
    }
  };

  if (sentRef) {
    return (
      <div className="border-t-2 border-kia-red bg-stone p-8 md:p-12">
        <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
          Message Sent · Ref {sentRef}
        </p>
        <h3 className="mt-3 text-3xl font-light tracking-tight text-midnight">
          Thank you for contacting Kia Bangladesh
        </h3>
        <p className="mt-4 text-base font-light leading-relaxed text-midnight/80">
          Our team at {KIA_BD.distributor} has received your inquiry regarding{" "}
          <strong className="font-bold text-midnight">{topic}</strong> and will
          reach out to <strong className="font-bold text-midnight">{phone}</strong>{" "}
          or {email}.
        </p>
        <button
          type="button"
          onClick={() => {
            setSentRef(null);
            setMessage("");
          }}
          className="btn btn-dark mt-8"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-6 border border-midnight/15 bg-white p-8 md:p-12"
    >
      <div>
        <label
          htmlFor="contact-topic"
          className="block text-xs font-bold uppercase tracking-wider text-ash"
        >
          Inquiry Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-2 w-full border border-midnight/20 bg-white px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
        >
          {TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold uppercase tracking-wider text-ash"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="mt-2 w-full border border-midnight/20 px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-bold uppercase tracking-wider text-ash"
          >
            Phone *
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+880 1XXX-XXXXXX"
            className="mt-2 w-full border border-midnight/20 px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-xs font-bold uppercase tracking-wider text-ash"
        >
          Email *
        </label>
        <input
          id="contact-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="mt-2 w-full border border-midnight/20 px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-bold uppercase tracking-wider text-ash"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us which Kia model or service you're interested in..."
          className="mt-2 w-full border border-midnight/20 px-4 py-3 text-sm text-midnight focus:border-midnight focus:outline-none"
        />
      </div>

      {submitError && (
        <p className="border-l-4 border-kia-red bg-red-50 px-4 py-3 text-sm font-bold text-red-900">
          {submitError}
        </p>
      )}

      <button type="submit" disabled={submitting} className="btn btn-dark">
        {submitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
