"use client";

import { adminFetch } from "@/data/admin";
import Modal from "./Modal";
import { useCallback, useEffect, useState } from "react";
import type {
  TrimSpecsJson,
  VehicleContentJson,
  VehicleMediaOverrides,
} from "@/data/admin-types";
import type { VehicleCategory } from "@/data/vehicles/types";

type AdminTrim = {
  id?: number;
  name: string;
  priceBdt?: string | null;
  summaryLength: string;
  summaryWidth: string;
  summaryHeight: string;
  specs: TrimSpecsJson;
};

type AdminVehicle = {
  id: number;
  slug: string;
  name: string;
  category: VehicleCategory;
  status: "draft" | "published";
  displayOrder: number;
  hasVideos: boolean;
  showPrice: boolean;
  startingPriceBdt: string | null;
  tagline: string;
  metaDescription: string;
  heroAlt: string;
  specsDisclaimer: string | null;
  content: VehicleContentJson;
  mediaOverrides: VehicleMediaOverrides;
  trims: AdminTrim[];
};

const SPEC_FIELDS: { key: keyof TrimSpecsJson; label: string }[] = [
  { key: "highlights", label: "Highlights" },
  { key: "powertrain", label: "Powertrain" },
  { key: "exterior", label: "Exterior" },
  { key: "interior", label: "Interior" },
  { key: "safety", label: "Safety" },
  { key: "convenience", label: "Convenience" },
  { key: "infotainment", label: "Infotainment & Technology" },
];

export default function VehiclesManager() {
  const [list, setList] = useState<AdminVehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<AdminVehicle | null>(null);
  const [activeTrimIdx, setActiveTrimIdx] = useState(0);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newForm, setNewForm] = useState({
    name: "",
    slug: "",
    category: "SUV" as VehicleCategory,
    tagline: "",
  });

  const load = useCallback(async () => {
    setLoading(true);
    const res = await adminFetch("/api/admin/vehicles");
    if (res.ok) {
      const data = await res.json();
      setList(data.vehicles || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await adminFetch("/api/admin/vehicles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newForm),
    });
    if (res.ok) {
      setShowCreate(false);
      setNewForm({ name: "", slug: "", category: "SUV", tagline: "" });
      await load();
      flash("Vehicle created.");
    } else {
      const err = await res.json();
      flash(err.error || "Failed to create vehicle");
    }
  };

  const handleSave = async () => {
    if (!selected) return;
    setSaving(true);
    const res = await adminFetch(`/api/admin/vehicles/${selected.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(selected),
    });
    setSaving(false);
    if (res.ok) {
      flash(`Saved Kia ${selected.name} & updated live pages.`);
      await load();
    } else {
      flash((await res.json()).error ?? "Failed to save vehicle changes.");
    }
  };

  const handleMediaUpload = async (
    slot: keyof VehicleMediaOverrides,
    file: File,
  ) => {
    if (!selected) return;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", `vehicles/${selected.slug}`);
    const res = await adminFetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (res.ok && data.url) {
      setSelected({
        ...selected,
        mediaOverrides: { ...selected.mediaOverrides, [slot]: data.url },
      });
      flash(`Uploaded ${slot} image (auto-converted to WebP). Remember to Save.`);
    } else {
      flash(data.error || "Upload failed");
    }
  };

  const addTrim = () => {
    if (!selected) return;
    const base = selected.trims[0];
    const nextTrim: AdminTrim = {
      name: `Trim ${selected.trims.length + 1}`,
      priceBdt: "",
      summaryLength: base?.summaryLength || "—",
      summaryWidth: base?.summaryWidth || "—",
      summaryHeight: base?.summaryHeight || "—",
      specs: {
        highlights: [],
        exteriorColors: base?.specs.exteriorColors ?? [
          { name: "Glacier White Pearl", swatch: "#eceeef" },
        ],
        interiorColors: base?.specs.interiorColors ?? [
          { name: "Black Interior", swatch: "#1a1d21" },
        ],
        dimensions: base?.specs.dimensions ?? [],
        powertrain: [],
        exterior: [],
        interior: [],
        safety: [],
        convenience: [],
        infotainment: [],
      },
    };
    const nextTrims = [...selected.trims, nextTrim];
    setSelected({ ...selected, trims: nextTrims });
    setActiveTrimIdx(nextTrims.length - 1);
  };

  const removeTrim = (idx: number) => {
    if (!selected || selected.trims.length <= 1) return;
    const nextTrims = selected.trims.filter((_, i) => i !== idx);
    setSelected({ ...selected, trims: nextTrims });
    setActiveTrimIdx(Math.max(0, idx - 1));
  };

  const updateActiveTrim = (patch: Partial<AdminTrim>) => {
    if (!selected) return;
    const nextTrims = selected.trims.map((t, i) =>
      i === activeTrimIdx ? { ...t, ...patch } : t,
    );
    setSelected({ ...selected, trims: nextTrims });
  };

  const activeTrim = selected?.trims[activeTrimIdx];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-midnight">
            Vehicles &amp; Trim Specifications
          </h2>
          <p className="text-sm text-ash">
            Manage all Kia Bangladesh models, BDT pricing visibility, media
            uploads, and 9-section trim specifications.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate((s) => !s)}
          className="btn btn-sm btn-dark"
        >
          {showCreate ? "Close" : "+ Add vehicle"}
        </button>
      </div>

      {toast && (
        <div className="border-l-4 border-kia-red bg-white px-4 py-3 text-sm font-bold text-midnight shadow-sm">
          {toast}
        </div>
      )}

      {showCreate && (
        <form
          onSubmit={handleCreate}
          className="grid gap-4 border border-midnight/15 bg-white p-6 md:grid-cols-4"
        >
          <input
            required
            placeholder="Model Name (e.g. Carnival)"
            value={newForm.name}
            onChange={(e) =>
              setNewForm({
                ...newForm,
                name: e.target.value,
                slug: e.target.value
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/(^-|-$)/g, ""),
              })
            }
            className="border border-midnight/20 px-3 py-2 text-sm"
          />
          <input
            required
            placeholder="URL Slug (e.g. carnival)"
            value={newForm.slug}
            onChange={(e) => setNewForm({ ...newForm, slug: e.target.value })}
            className="border border-midnight/20 px-3 py-2 text-sm"
          />
          <select
            value={newForm.category}
            onChange={(e) =>
              setNewForm({
                ...newForm,
                category: e.target.value as VehicleCategory,
              })
            }
            className="border border-midnight/20 bg-white px-3 py-2 text-sm"
          >
            <option value="SUV">SUV</option>
            <option value="MPV">MPV</option>
            <option value="Sedan">Sedan</option>
            <option value="PBV">PBV</option>
          </select>
          <input
            required
            placeholder="Hero Tagline"
            value={newForm.tagline}
            onChange={(e) => setNewForm({ ...newForm, tagline: e.target.value })}
            className="border border-midnight/20 px-3 py-2 text-sm md:col-span-3"
          />
          <button type="submit" className="btn btn-sm btn-dark">
            Create draft vehicle
          </button>
        </form>
      )}

      {/* Vehicle Table */}
      <div className="overflow-x-auto border border-midnight/15 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-midnight/15 bg-stone/60 text-xs uppercase tracking-wider text-ash">
            <tr>
              <th className="px-5 py-3">Model</th>
              <th className="px-5 py-3">Category</th>
              <th className="px-5 py-3">Trims</th>
              <th className="px-5 py-3">BDT Price</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-midnight/10">
            {loading ? (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center text-ash">
                  Loading vehicles...
                </td>
              </tr>
            ) : (
              list.map((v) => (
                <tr key={v.id} className="hover:bg-stone/30">
                  <td className="px-5 py-4">
                    <p className="font-bold text-midnight">Kia {v.name}</p>
                    <p className="text-xs text-ash">/vehicles/{v.slug}</p>
                  </td>
                  <td className="px-5 py-4">{v.category}</td>
                  <td className="px-5 py-4">{v.trims.length}</td>
                  <td className="px-5 py-4">
                    {v.showPrice && v.startingPriceBdt
                      ? v.startingPriceBdt
                      : "Hidden"}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        v.status === "published"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {v.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setSelected(structuredClone(v));
                        setActiveTrimIdx(0);
                      }}
                      className="font-bold text-midnight underline"
                    >
                      Edit vehicle &amp; specs
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Selected Vehicle Editor */}
      {selected && (
        <Modal label={`Edit Kia ${selected.name}`} message={toast} onClose={() => setSelected(null)}>
        <div className="space-y-8 px-6 pb-8 md:px-8">
          <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-4 border-b border-midnight/15 bg-white py-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
                Editing Vehicle
              </p>
              <h3 className="text-2xl font-bold text-midnight">
                Kia {selected.name}
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="btn btn-sm btn-dark"
              >
                {saving ? "Saving..." : "Save & publish changes"}
              </button>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full border border-midnight/20 px-4 py-1.5 text-sm font-bold"
              >
                Close editor
              </button>
            </div>
          </div>

          {/* Core Details */}
          <div className="grid gap-5 md:grid-cols-3">
            <div>
              <label className="text-xs font-bold uppercase text-ash">
                Model Name
              </label>
              <input
                value={selected.name}
                onChange={(e) =>
                  setSelected({ ...selected, name: e.target.value })
                }
                className="mt-1 w-full border border-midnight/20 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-ash">
                Category
              </label>
              <select
                value={selected.category}
                onChange={(e) =>
                  setSelected({
                    ...selected,
                    category: e.target.value as VehicleCategory,
                  })
                }
                className="mt-1 w-full border border-midnight/20 bg-white px-3 py-2 text-sm"
              >
                <option value="SUV">SUV</option>
                <option value="MPV">MPV</option>
                <option value="Sedan">Sedan</option>
                <option value="PBV">PBV</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-ash">
                Status
              </label>
              <select
                value={selected.status}
                onChange={(e) =>
                  setSelected({
                    ...selected,
                    status: e.target.value as "draft" | "published",
                  })
                }
                className="mt-1 w-full border border-midnight/20 bg-white px-3 py-2 text-sm"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="text-xs font-bold uppercase text-ash">
                Hero Tagline
              </label>
              <input
                value={selected.tagline}
                onChange={(e) =>
                  setSelected({ ...selected, tagline: e.target.value })
                }
                className="mt-1 w-full border border-midnight/20 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-ash">
                Optional BDT Starting Price
              </label>
              <div className="mt-1 flex items-center gap-2">
                <input
                  placeholder="e.g. ৳48,50,000"
                  value={selected.startingPriceBdt || ""}
                  onChange={(e) =>
                    setSelected({
                      ...selected,
                      startingPriceBdt: e.target.value || null,
                    })
                  }
                  className="w-full border border-midnight/20 px-3 py-2 text-sm"
                />
                <label className="flex shrink-0 items-center gap-1.5 text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={selected.showPrice}
                    onChange={(e) =>
                      setSelected({ ...selected, showPrice: e.target.checked })
                    }
                  />
                  Show
                </label>
              </div>
            </div>
          </div>

          {/* Media Overrides Uploader */}
          <div className="border-t border-midnight/15 pt-6">
            <h4 className="text-sm font-bold uppercase tracking-wider text-midnight">
              Media Overrides (Auto-converts to WebP on VPS SSD)
            </h4>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {(["hero", "nav", "cabin", "spotlight", "closing"] as const).map(
                (slot) => (
                  <div
                    key={slot}
                    className="border border-midnight/15 bg-stone/40 p-3 text-xs"
                  >
                    <p className="font-bold uppercase text-midnight">{slot}</p>
                    <p className="mt-1 truncate text-ash">
                      {selected.mediaOverrides?.[slot] || "Using default slot"}
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleMediaUpload(slot, f);
                      }}
                      className="mt-2 w-full text-[11px]"
                    />
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Trims & Specifications Editor */}
          <div className="border-t border-midnight/15 pt-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-midnight">
                Trims &amp; 9-Section Specifications ({selected.trims.length})
              </h4>
              <button
                type="button"
                onClick={addTrim}
                className="rounded-full border border-midnight px-4 py-1 text-xs font-bold text-midnight hover:bg-midnight hover:text-white"
              >
                + Add trim
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 border-b border-midnight/10 pb-3">
              {selected.trims.map((t, idx) => (
                <button
                  key={`${t.name}-${idx}`}
                  type="button"
                  onClick={() => setActiveTrimIdx(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    idx === activeTrimIdx
                      ? "bg-midnight text-white"
                      : "bg-stone text-midnight hover:bg-midnight/10"
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>

            {activeTrim && (
              <div className="mt-6 space-y-5">
                <div className="grid gap-4 md:grid-cols-5">
                  <div>
                    <label className="text-xs font-bold text-ash">
                      Trim Name
                    </label>
                    <input
                      value={activeTrim.name}
                      onChange={(e) =>
                        updateActiveTrim({ name: e.target.value })
                      }
                      className="mt-1 w-full border border-midnight/20 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-ash">
                      Overall Length
                    </label>
                    <input
                      value={activeTrim.summaryLength}
                      onChange={(e) =>
                        updateActiveTrim({ summaryLength: e.target.value })
                      }
                      className="mt-1 w-full border border-midnight/20 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-ash">
                      Overall Width
                    </label>
                    <input
                      value={activeTrim.summaryWidth}
                      onChange={(e) =>
                        updateActiveTrim({ summaryWidth: e.target.value })
                      }
                      className="mt-1 w-full border border-midnight/20 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-ash">
                      Overall Height
                    </label>
                    <input
                      value={activeTrim.summaryHeight}
                      onChange={(e) =>
                        updateActiveTrim({ summaryHeight: e.target.value })
                      }
                      className="mt-1 w-full border border-midnight/20 px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="flex items-end justify-end">
                    {selected.trims.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeTrim(activeTrimIdx)}
                        className="text-xs font-bold text-kia-red underline"
                      >
                        Remove trim
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {SPEC_FIELDS.map(({ key, label }) => {
                    const arr = (activeTrim.specs[key] as string[]) || [];
                    return (
                      <div key={key}>
                        <label className="text-xs font-bold uppercase text-ash">
                          {label} (one feature per line)
                        </label>
                        <textarea
                          rows={5}
                          value={arr.join("\n")}
                          onChange={(e) => {
                            const lines = e.target.value
                              .split("\n")
                              .map((s) => s.trim())
                              .filter(Boolean);
                            updateActiveTrim({
                              specs: { ...activeTrim.specs, [key]: lines },
                            });
                          }}
                          className="mt-1 w-full border border-midnight/20 p-3 font-mono text-xs"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
        </Modal>
      )}
    </div>
  );
}
