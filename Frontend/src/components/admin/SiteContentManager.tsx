"use client";

import { adminFetch } from "@/data/admin";
import { useCallback, useEffect, useState } from "react";

type HeroSlideRow = {
  id: number;
  title: string;
  text: string;
  cta: string;
  href: string;
  image: string;
  video: string | null;
  sortOrder: number;
  active: boolean;
};

type ShowroomRow = {
  id: number;
  name: string;
  type: string;
  address: string;
  shortAddress: string;
  phones: string[];
  email: string;
  mapUrl: string;
  openingHours: string | null;
  corporateContact: string | null;
  isPrimary: boolean;
};

type ServicePkgRow = {
  id: number;
  slug: string;
  name: string;
  tag: string;
  summary: string;
  items: string[];
  status: string;
};

type SettingsRow = {
  brand: string;
  distributor: string;
  parentGroup: string;
  warrantyHeadline: string;
  warrantyPrivateTerm: string;
  warrantyCommercialTerm: string;
  specsDisclaimer: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  linkedinUrl: string;
};

export default function SiteContentManager() {
  const [subTab, setSubTab] = useState<
    "hero" | "showrooms" | "packages" | "settings"
  >("hero");
  const [heroSlides, setHeroSlides] = useState<HeroSlideRow[]>([]);
  const [showrooms, setShowrooms] = useState<ShowroomRow[]>([]);
  const [packages, setPackages] = useState<ServicePkgRow[]>([]);
  const [settings, setSettings] = useState<SettingsRow | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await adminFetch("/api/admin/content");
    if (res.ok) {
      const data = await res.json();
      setHeroSlides(data.heroSlides || []);
      setShowrooms(data.showrooms || []);
      setPackages(data.servicePackages || []);
      setSettings(data.settings || null);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const patchContent = async (payload: Record<string, unknown>, msg: string) => {
    const res = await adminFetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      await load();
      flash(msg);
    } else {
      flash("Save failed.");
    }
  };

  const uploadSlideMedia = async (
    slide: HeroSlideRow,
    field: "image" | "video",
    file: File,
  ) => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", "hero");
    const res = await adminFetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (res.ok && data.url) {
      setHeroSlides((prev) =>
        prev.map((s) => (s.id === slide.id ? { ...s, [field]: data.url } : s)),
      );
      flash(`Uploaded ${field}. Click Save slide to publish.`);
    } else {
      flash(data.error || "Upload failed");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-midnight">
          Site Content &amp; Settings
        </h2>
        <p className="text-sm text-ash">
          Manage Homepage Hero slides (videos &amp; posters), Showrooms, My
          Convenience Service Packages, and Global Kia Bangladesh settings.
        </p>
      </div>

      {toast && (
        <div className="border-l-4 border-kia-red bg-white px-4 py-2.5 text-sm font-bold text-midnight shadow-sm">
          {toast}
        </div>
      )}

      <div className="flex flex-wrap gap-6 border-b border-midnight/15 pb-3">
        {[
          { id: "hero" as const, label: "Hero Slideshow" },
          { id: "showrooms" as const, label: "Showrooms & Service" },
          { id: "packages" as const, label: "Service Packages" },
          { id: "settings" as const, label: "Global Settings & Warranty" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id)}
            className={`relative pt-2 text-sm ${
              subTab === t.id
                ? "font-bold text-midnight"
                : "text-ash hover:text-midnight"
            }`}
          >
            <span
              aria-hidden
              className={`absolute inset-x-0 top-0 h-[2px] ${
                subTab === t.id ? "bg-kia-red" : "bg-transparent"
              }`}
            />
            {t.label}
          </button>
        ))}
      </div>

      {subTab === "hero" && (
        <div className="space-y-5">
          {heroSlides.map((slide, idx) => (
            <div
              key={slide.id}
              className="space-y-4 border border-midnight/15 bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
                  Slide {idx + 1}
                </p>
                <label className="flex items-center gap-2 text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={slide.active}
                    onChange={(e) =>
                      setHeroSlides((prev) =>
                        prev.map((s) =>
                          s.id === slide.id ? { ...s, active: e.target.checked } : s,
                        ),
                      )
                    }
                  />
                  Active
                </label>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  value={slide.title}
                  onChange={(e) =>
                    setHeroSlides((prev) =>
                      prev.map((s) =>
                        s.id === slide.id ? { ...s, title: e.target.value } : s,
                      ),
                    )
                  }
                  placeholder="Headline"
                  className="border border-midnight/20 px-3 py-2 text-sm font-bold"
                />
                <input
                  value={slide.cta}
                  onChange={(e) =>
                    setHeroSlides((prev) =>
                      prev.map((s) =>
                        s.id === slide.id ? { ...s, cta: e.target.value } : s,
                      ),
                    )
                  }
                  placeholder="Button text"
                  className="border border-midnight/20 px-3 py-2 text-sm"
                />
                <input
                  value={slide.text}
                  onChange={(e) =>
                    setHeroSlides((prev) =>
                      prev.map((s) =>
                        s.id === slide.id ? { ...s, text: e.target.value } : s,
                      ),
                    )
                  }
                  placeholder="Subtitle"
                  className="border border-midnight/20 px-3 py-2 text-sm"
                />
                <input
                  value={slide.href}
                  onChange={(e) =>
                    setHeroSlides((prev) =>
                      prev.map((s) =>
                        s.id === slide.id ? { ...s, href: e.target.value } : s,
                      ),
                    )
                  }
                  placeholder="Link URL (e.g. /vehicles)"
                  className="border border-midnight/20 px-3 py-2 text-sm"
                />
                <div>
                  <label className="text-xs font-bold text-ash">
                    Poster Image URL or Upload
                  </label>
                  <input
                    value={slide.image}
                    onChange={(e) =>
                      setHeroSlides((prev) =>
                        prev.map((s) =>
                          s.id === slide.id ? { ...s, image: e.target.value } : s,
                        ),
                      )
                    }
                    className="mt-1 w-full border border-midnight/20 px-3 py-2 text-xs"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) uploadSlideMedia(slide, "image", f);
                    }}
                    className="mt-1.5 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-ash">
                    Optional MP4 Video URL or Upload
                  </label>
                  <input
                    value={slide.video || ""}
                    onChange={(e) =>
                      setHeroSlides((prev) =>
                        prev.map((s) =>
                          s.id === slide.id
                            ? { ...s, video: e.target.value || null }
                            : s,
                        ),
                      )
                    }
                    placeholder="/kia-video/hero-slide-1.mp4"
                    className="mt-1 w-full border border-midnight/20 px-3 py-2 text-xs"
                  />
                  <input
                    type="file"
                    accept="video/mp4,video/webm"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) uploadSlideMedia(slide, "video", f);
                    }}
                    className="mt-1.5 text-xs"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  patchContent(
                    { section: "hero", ...slide },
                    `Saved Hero Slide ${idx + 1}.`,
                  )
                }
                className="btn btn-sm btn-dark"
              >
                Save slide
              </button>
            </div>
          ))}
        </div>
      )}

      {subTab === "showrooms" && (
        <div className="space-y-5">
          {showrooms.map((sh) => (
            <div
              key={sh.id}
              className="space-y-4 border border-midnight/15 bg-white p-6"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  value={sh.name}
                  onChange={(e) =>
                    setShowrooms((prev) =>
                      prev.map((r) =>
                        r.id === sh.id ? { ...r, name: e.target.value } : r,
                      ),
                    )
                  }
                  className="border border-midnight/20 px-3 py-2 text-sm font-bold"
                />
                <input
                  value={sh.email}
                  onChange={(e) =>
                    setShowrooms((prev) =>
                      prev.map((r) =>
                        r.id === sh.id ? { ...r, email: e.target.value } : r,
                      ),
                    )
                  }
                  className="border border-midnight/20 px-3 py-2 text-sm"
                />
                <input
                  value={sh.address}
                  onChange={(e) =>
                    setShowrooms((prev) =>
                      prev.map((r) =>
                        r.id === sh.id ? { ...r, address: e.target.value } : r,
                      ),
                    )
                  }
                  className="border border-midnight/20 px-3 py-2 text-sm md:col-span-2"
                />
                <input
                  value={sh.phones.join(", ")}
                  onChange={(e) =>
                    setShowrooms((prev) =>
                      prev.map((r) =>
                        r.id === sh.id
                          ? {
                              ...r,
                              phones: e.target.value
                                .split(",")
                                .map((p) => p.trim())
                                .filter(Boolean),
                            }
                          : r,
                      ),
                    )
                  }
                  placeholder="Phone numbers (comma separated)"
                  className="border border-midnight/20 px-3 py-2 text-sm"
                />
                <input
                  value={sh.corporateContact || ""}
                  onChange={(e) =>
                    setShowrooms((prev) =>
                      prev.map((r) =>
                        r.id === sh.id
                          ? { ...r, corporateContact: e.target.value }
                          : r,
                      ),
                    )
                  }
                  placeholder="Corporate Contact Name"
                  className="border border-midnight/20 px-3 py-2 text-sm"
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  patchContent(
                    { section: "showrooms", ...sh },
                    "Showroom details updated.",
                  )
                }
                className="btn btn-sm btn-dark"
              >
                Save showroom
              </button>
            </div>
          ))}
        </div>
      )}

      {subTab === "packages" && (
        <div className="space-y-5">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="space-y-4 border border-midnight/15 bg-white p-6"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  value={pkg.name}
                  onChange={(e) =>
                    setPackages((prev) =>
                      prev.map((p) =>
                        p.id === pkg.id ? { ...p, name: e.target.value } : p,
                      ),
                    )
                  }
                  className="border border-midnight/20 px-3 py-2 text-sm font-bold"
                />
                <input
                  value={pkg.tag}
                  onChange={(e) =>
                    setPackages((prev) =>
                      prev.map((p) =>
                        p.id === pkg.id ? { ...p, tag: e.target.value } : p,
                      ),
                    )
                  }
                  className="border border-midnight/20 px-3 py-2 text-sm"
                />
              </div>
              <textarea
                rows={2}
                value={pkg.summary}
                onChange={(e) =>
                  setPackages((prev) =>
                    prev.map((p) =>
                      p.id === pkg.id ? { ...p, summary: e.target.value } : p,
                    ),
                  )
                }
                className="w-full border border-midnight/20 p-3 text-sm"
              />
              <textarea
                rows={4}
                value={pkg.items.join("\n")}
                onChange={(e) =>
                  setPackages((prev) =>
                    prev.map((p) =>
                      p.id === pkg.id
                        ? {
                            ...p,
                            items: e.target.value
                              .split("\n")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          }
                        : p,
                    ),
                  )
                }
                className="w-full border border-midnight/20 p-3 font-mono text-xs"
              />
              <button
                type="button"
                onClick={() =>
                  patchContent(
                    { section: "service-packages", ...pkg },
                    `Saved ${pkg.name}.`,
                  )
                }
                className="btn btn-sm btn-dark"
              >
                Save package
              </button>
            </div>
          ))}
        </div>
      )}

      {subTab === "settings" && settings && (
        <div className="space-y-4 border border-midnight/15 bg-white p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-xs font-bold uppercase text-ash">
                Distributor Name
              </label>
              <input
                value={settings.distributor}
                onChange={(e) =>
                  setSettings({ ...settings, distributor: e.target.value })
                }
                className="mt-1 w-full border border-midnight/20 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-ash">
                Warranty Headline
              </label>
              <input
                value={settings.warrantyHeadline}
                onChange={(e) =>
                  setSettings({ ...settings, warrantyHeadline: e.target.value })
                }
                className="mt-1 w-full border border-midnight/20 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-ash">
                Private Warranty Terms
              </label>
              <input
                value={settings.warrantyPrivateTerm}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    warrantyPrivateTerm: e.target.value,
                  })
                }
                className="mt-1 w-full border border-midnight/20 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-ash">
                Commercial Warranty Terms
              </label>
              <input
                value={settings.warrantyCommercialTerm}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    warrantyCommercialTerm: e.target.value,
                  })
                }
                className="mt-1 w-full border border-midnight/20 px-3 py-2 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="text-xs font-bold uppercase text-ash">
                Global Specifications Disclaimer
              </label>
              <textarea
                rows={2}
                value={settings.specsDisclaimer}
                onChange={(e) =>
                  setSettings({ ...settings, specsDisclaimer: e.target.value })
                }
                className="mt-1 w-full border border-midnight/20 p-3 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-ash">
                Facebook URL
              </label>
              <input
                value={settings.facebookUrl}
                onChange={(e) =>
                  setSettings({ ...settings, facebookUrl: e.target.value })
                }
                className="mt-1 w-full border border-midnight/20 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-ash">
                Instagram URL
              </label>
              <input
                value={settings.instagramUrl}
                onChange={(e) =>
                  setSettings({ ...settings, instagramUrl: e.target.value })
                }
                className="mt-1 w-full border border-midnight/20 px-3 py-2 text-sm"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              patchContent(
                { section: "settings", ...settings },
                "Global Kia Bangladesh settings updated.",
              )
            }
            className="btn btn-sm btn-dark"
          >
            Save global settings
          </button>
        </div>
      )}
    </div>
  );
}
