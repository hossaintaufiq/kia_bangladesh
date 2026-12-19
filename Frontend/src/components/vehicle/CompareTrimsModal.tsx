"use client";

import { useEffect, useMemo, useState } from "react";
import type { VehicleTrimSpec } from "@/data/vehicles/types";

type Props = {
  open: boolean;
  onClose: () => void;
  vehicleName: string;
  trims: readonly VehicleTrimSpec[];
  activeTrimIndex: number;
};

type CompareCategory = {
  id: string;
  label: string;
  field: "powertrain" | "exterior" | "interior" | "safety" | "convenience" | "infotainment";
};

const COMPARE_CATEGORIES: readonly CompareCategory[] = [
  { id: "powertrain", label: "Powertrain", field: "powertrain" },
  { id: "safety", label: "Safety", field: "safety" },
  { id: "exterior", label: "Exterior", field: "exterior" },
  { id: "interior", label: "Interior", field: "interior" },
  { id: "convenience", label: "Convenience", field: "convenience" },
  { id: "infotainment", label: "Infotainment & Technology", field: "infotainment" },
];

export default function CompareTrimsModal({
  open,
  onClose,
  vehicleName,
  trims,
  activeTrimIndex,
}: Props) {
  const [diffOnly, setDiffOnly] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    color: true,
    powertrain: true,
    safety: true,
    exterior: false,
    interior: false,
    convenience: false,
    infotainment: false,
  });

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const categoryRows = useMemo(() => {
    const out: Record<string, { label: string; present: boolean[] }[]> = {};
    for (const cat of COMPARE_CATEGORIES) {
      const seen = new Map<string, string>();
      for (const trim of trims) {
        for (const item of trim[cat.field]) {
          const norm = item.trim().toLowerCase();
          if (norm && !seen.has(norm)) seen.set(norm, item.trim());
        }
      }
      const rows = [...seen.entries()].map(([norm, label]) => ({
        label,
        present: trims.map((t) =>
          t[cat.field].some((item) => item.trim().toLowerCase() === norm),
        ),
      }));
      out[cat.id] = diffOnly
        ? rows.filter((r) => !(r.present.every(Boolean) || r.present.every((p) => !p)))
        : rows;
    }
    return out;
  }, [trims, diffOnly]);

  if (!open) return null;

  const toggle = (id: string) =>
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Kia ${vehicleName} variant comparison`}
      className="fixed inset-0 z-[60] flex flex-col bg-white text-midnight"
    >
      {/* Top header */}
      <div className="border-b border-midnight/15 bg-white px-6 py-5 md:px-12">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 text-sm font-bold text-midnight/80 transition-colors hover:text-midnight"
            >
              <span aria-hidden>←</span>
              <span>Back to specs</span>
            </button>
            <h2 className="text-xl font-bold tracking-tight md:text-2xl">
              Kia {vehicleName} Variant Comparison
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-5 text-midnight/75">
              <span className="inline-flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-full bg-kia-red" aria-hidden />
                <span>Standard</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block font-bold text-midnight/40" aria-hidden>
                  —
                </span>
                <span>Not included</span>
              </span>
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 select-none text-sm font-bold text-midnight">
              <input
                type="checkbox"
                checked={diffOnly}
                onChange={(e) => setDiffOnly(e.target.checked)}
                className="h-4 w-4 accent-midnight"
              />
              <span>Differences only</span>
            </label>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close comparison"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-midnight/15 text-lg leading-none transition-colors hover:bg-stone"
            >
              ×
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable comparison matrix */}
      <div className="flex-1 overflow-auto px-6 pb-16 md:px-12">
        <div className="mx-auto max-w-[1600px]">
          <div className="min-w-[720px]">
            {/* Sticky trim headers */}
            <div
              className="sticky top-0 z-10 grid border-b-2 border-midnight bg-white py-4"
              style={{
                gridTemplateColumns: `minmax(220px, 1.4fr) repeat(${trims.length}, minmax(105px, 1fr))`,
              }}
            >
              <div className="pr-4 text-xs font-bold uppercase tracking-wider text-ash">
                Feature / Trim
              </div>
              {trims.map((t, idx) => (
                <div
                  key={t.name}
                  className={`px-2 text-center text-sm font-bold ${
                    idx === activeTrimIndex ? "text-kia-red" : "text-midnight"
                  }`}
                >
                  {t.name}
                </div>
              ))}
            </div>

            {/* Color section */}
            <div className="border-b border-midnight/15">
              <button
                type="button"
                aria-expanded={openSections.color}
                onClick={() => toggle("color")}
                className="flex w-full items-center justify-between py-5 text-left"
              >
                <span className="text-lg font-bold tracking-tight">Color</span>
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className={`h-5 w-5 transition-transform duration-300 ${
                    openSections.color ? "rotate-180" : ""
                  }`}
                  aria-hidden
                >
                  <path d="M5 7.5L10 12.5L15 7.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {openSections.color && (
                <div className="pb-6">
                  <div
                    className="grid items-start border-t border-midnight/10 py-4"
                    style={{
                      gridTemplateColumns: `minmax(220px, 1.4fr) repeat(${trims.length}, minmax(105px, 1fr))`,
                    }}
                  >
                    <div className="pr-4 text-sm font-bold text-midnight/85">Exterior</div>
                    {trims.map((t) => (
                      <div key={t.name} className="flex flex-wrap justify-center gap-1.5 px-2">
                        {t.exteriorColors.map((c) => (
                          <span
                            key={c.name}
                            title={c.name}
                            className="inline-block h-5 w-5 rounded-full border border-midnight/20"
                            style={{ background: c.swatch }}
                          />
                        ))}
                      </div>
                    ))}
                  </div>

                  <div
                    className="grid items-start border-t border-midnight/10 py-4"
                    style={{
                      gridTemplateColumns: `minmax(220px, 1.4fr) repeat(${trims.length}, minmax(105px, 1fr))`,
                    }}
                  >
                    <div className="pr-4 text-sm font-bold text-midnight/85">Interior</div>
                    {trims.map((t) => (
                      <div
                        key={t.name}
                        className="flex flex-col items-center gap-1.5 px-2 text-center"
                      >
                        <div className="flex flex-wrap justify-center gap-1.5">
                          {t.interiorColors.map((c) => (
                            <span
                              key={c.name}
                              title={c.name}
                              className="inline-block h-5 w-5 rounded-full border border-midnight/20"
                              style={{ background: c.swatch }}
                            />
                          ))}
                        </div>
                        <span className="text-[11px] leading-snug text-midnight/65">
                          {t.interiorColors.map((c) => c.name).join(" / ")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Feature categories */}
            {COMPARE_CATEGORIES.map((cat) => {
              const rows = categoryRows[cat.id] || [];
              const isOpen = !!openSections[cat.id];
              return (
                <div key={cat.id} className="border-b border-midnight/15">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(cat.id)}
                    className="flex w-full items-center justify-between py-5 text-left"
                  >
                    <span className="text-lg font-bold tracking-tight">
                      {cat.label}
                      <span className="ml-2 text-xs font-normal text-ash">
                        ({rows.length})
                      </span>
                    </span>
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      className={`h-5 w-5 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden
                    >
                      <path
                        d="M5 7.5L10 12.5L15 7.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {isOpen && (
                    <div className="pb-4">
                      {rows.length === 0 ? (
                        <p className="border-t border-midnight/10 py-4 text-sm text-ash">
                          All trims share identical specifications in this category.
                        </p>
                      ) : (
                        rows.map((row) => (
                          <div
                            key={row.label}
                            className="grid items-center border-t border-midnight/10 py-3.5 text-sm hover:bg-stone/50"
                            style={{
                              gridTemplateColumns: `minmax(220px, 1.4fr) repeat(${trims.length}, minmax(105px, 1fr))`,
                            }}
                          >
                            <div className="pr-4 font-normal text-midnight/90">{row.label}</div>
                            {row.present.map((included, idx) => (
                              <div
                                key={`${row.label}-${trims[idx].name}`}
                                className="flex justify-center px-2"
                              >
                                {included ? (
                                  <span
                                    className="inline-block h-2.5 w-2.5 rounded-full bg-kia-red"
                                    aria-label="Standard"
                                  />
                                ) : (
                                  <span className="text-midnight/30" aria-label="Not included">
                                    —
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
