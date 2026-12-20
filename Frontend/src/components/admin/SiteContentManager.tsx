"use client";

import { useState } from "react";
import { api } from "@/data/admin";
import Fields, { type FieldSpec, type Values } from "./Fields";
import RecordManager, { type RecordConfig } from "./RecordManager";
import { PageTitle, Toast, useData, useToast } from "./ui";

const HERO: RecordConfig = {
  path: "/hero-slides",
  noun: "slide",
  fields: [
    { name: "title", label: "Headline" },
    { name: "cta", label: "Button text" },
    { name: "text", label: "Subtitle", type: "textarea", wide: true },
    { name: "href", label: "Button link" },
    { name: "sortOrder", label: "Position", type: "number" },
    { name: "image", label: "Poster image", type: "media" },
    { name: "video", label: "Video (optional)", type: "media" },
    { name: "active", label: "Shown on the website", type: "checkbox" },
  ],
  blank: { title: "", text: "", cta: "Discover", href: "/vehicles", image: "", video: null, active: true },
  title: (s) => String(s.title),
  subtitle: (s) => `${s.active ? "Shown" : "Hidden"}${s.video ? " · with video" : ""}`,
};

const SHOWROOMS: RecordConfig = {
  path: "/showrooms",
  noun: "showroom",
  fields: [
    { name: "name", label: "Name", wide: true },
    { name: "city", label: "City" },
    { name: "label", label: "Short label" },
    { name: "type", label: "Type" },
    { name: "openingHours", label: "Opening hours" },
    { name: "address", label: "Address", type: "textarea", wide: true },
    { name: "shortAddress", label: "Short address", wide: true },
    { name: "phones", label: "Phone numbers (comma separated)", type: "csv" },
    { name: "email", label: "Email" },
    { name: "mapUrl", label: "Map link", wide: true },
    { name: "embedUrl", label: "Embedded map address", wide: true },
    { name: "corporateContact", label: "Corporate contact" },
    { name: "sortOrder", label: "Position", type: "number" },
    { name: "isPrimary", label: "Main showroom", type: "checkbox" },
  ],
  blank: {
    name: "",
    city: "",
    label: "Showroom",
    type: "Showroom",
    openingHours: "",
    address: "",
    shortAddress: "",
    phones: [],
    email: "",
    mapUrl: "",
    embedUrl: "",
    corporateContact: "",
    isPrimary: false,
  },
  title: (s) => String(s.name),
  subtitle: (s) => `${s.city} · ${s.type}`,
};

const PACKAGES: RecordConfig = {
  path: "/service-packages",
  noun: "package",
  fields: [
    { name: "name", label: "Name" },
    { name: "tag", label: "Tag line" },
    { name: "slug", label: "Short id" },
    { name: "status", label: "Status", type: "select", options: ["published", "draft"] },
    { name: "sortOrder", label: "Position", type: "number" },
    { name: "summary", label: "Summary", type: "textarea", wide: true },
    { name: "items", label: "What is included", type: "lines", wide: true },
  ],
  blank: { name: "", tag: "", slug: "", status: "published", summary: "", items: [] },
  slugSource: "name",
  title: (p) => String(p.name),
  subtitle: (p) => `${p.tag} · ${p.status}`,
};

const SETTINGS: FieldSpec[] = [
  { name: "brand", label: "Brand name" },
  { name: "distributor", label: "Distributor" },
  { name: "parentGroup", label: "Parent group" },
  { name: "warrantyHeadline", label: "Warranty headline" },
  { name: "warrantyPrivateTerm", label: "Private warranty terms", type: "textarea" },
  { name: "warrantyCommercialTerm", label: "Commercial warranty terms", type: "textarea" },
  { name: "specsDisclaimer", label: "Specifications disclaimer", type: "textarea", wide: true },
  { name: "facebookUrl", label: "Facebook" },
  { name: "instagramUrl", label: "Instagram" },
  { name: "youtubeUrl", label: "YouTube" },
  { name: "linkedinUrl", label: "LinkedIn" },
];

function GlobalSettings() {
  const { data, error } = useData<{ settings: Values }>("/settings");
  const { toast, run } = useToast();
  const [draft, setDraft] = useState<Values | null>(null);
  const values = draft ?? data?.settings;
  if (!values) return <Toast message={error} />;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        run(() => api("/settings", "PATCH", values), "Settings saved.");
      }}
      className="space-y-5 border border-midnight/15 bg-white p-6"
    >
      <Fields fields={SETTINGS} values={values} onChange={setDraft} />
      <button type="submit" className="btn btn-sm btn-dark">
        Save settings
      </button>
      <Toast message={toast} />
    </form>
  );
}

const TABS = [
  { id: "hero", label: "Hero Slideshow" },
  { id: "showrooms", label: "Showrooms & Service" },
  { id: "packages", label: "Service Packages" },
  { id: "settings", label: "Global Settings & Warranty" },
] as const;

export default function SiteContentManager() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("hero");

  return (
    <div className="space-y-6">
      <PageTitle title="Site Content & Settings" intro="Home page slideshow, showrooms, service packages and website-wide text." />
      <div className="flex flex-wrap gap-6 border-b border-midnight/15 pb-3">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`border-t-2 pt-2 text-sm ${tab === t.id ? "border-kia-red font-bold" : "border-transparent text-ash"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tab === "hero" && <RecordManager key="hero" {...HERO} />}
      {tab === "showrooms" && <RecordManager key="showrooms" {...SHOWROOMS} />}
      {tab === "packages" && <RecordManager key="packages" {...PACKAGES} />}
      {tab === "settings" && <GlobalSettings />}
    </div>
  );
}
