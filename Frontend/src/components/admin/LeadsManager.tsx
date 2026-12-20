"use client";

import { useState } from "react";
import { api } from "@/data/admin";
import { Notice, PageTitle, Toast, useData, useToast } from "./ui";

type Lead = Record<string, string>;
type Leads = { testDrives: Lead[]; services: Lead[]; inquiries: Lead[]; brochureRequests: Lead[] };

const TABS = [
  {
    kind: "test-drives",
    list: "testDrives",
    label: "Test Drives",
    statuses: ["new", "confirmed", "completed", "cancelled"],
    detail: (r: Lead) => [`Kia ${r.vehicleName} (${r.trimName})`, `Preferred: ${r.preferredDate} · ${r.timeSlot}`],
  },
  {
    kind: "services",
    list: "services",
    label: "Service Bookings",
    statuses: ["new", "scheduled", "in_workshop", "completed", "cancelled"],
    detail: (r: Lead) => [
      `Kia ${r.model} — ${r.serviceType}`,
      `Date: ${r.preferredDate}${r.registrationNo ? ` · Reg: ${r.registrationNo}` : ""}`,
      r.customerNotes,
    ],
  },
  {
    kind: "inquiries",
    list: "inquiries",
    label: "Contact & Corporate",
    statuses: ["new", "replied", "closed"],
    detail: (r: Lead) => [r.topic, r.message],
  },
  {
    kind: "brochures",
    list: "brochureRequests",
    label: "Brochure Requests",
    statuses: [],
    detail: (r: Lead) => [`Kia ${r.vehicleName}`, r.address],
  },
] as const;

export default function LeadsManager() {
  const { data, error, reload } = useData<Leads>("/leads");
  const { toast, run } = useToast();
  const [active, setActive] = useState<(typeof TABS)[number]["kind"]>("test-drives");
  const [query, setQuery] = useState("");

  const tab = TABS.find((t) => t.kind === active)!;
  const q = query.trim().toLowerCase();
  const rows = (data?.[tab.list] ?? []).filter((r) => !q || Object.values(r).join(" ").toLowerCase().includes(q));

  const change = async (action: () => Promise<unknown>, message: string) => {
    if (await run(action, message)) await reload();
  };

  return (
    <div className="space-y-6">
      <PageTitle title="Lead CRM Inbox" intro="What visitors sent from the website's forms.">
        <div className="flex gap-3">
          <button type="button" onClick={reload} className="btn btn-sm btn-outline">
            Refresh
          </button>
          <a href={`/api/admin/leads/${tab.kind}/export.csv`} className="btn btn-sm btn-dark">
            Export CSV
          </a>
        </div>
      </PageTitle>

      <Toast message={toast ?? error} />

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-midnight/15 pb-4">
        <div className="flex flex-wrap gap-6">
          {TABS.map((t) => (
            <button
              key={t.kind}
              type="button"
              onClick={() => setActive(t.kind)}
              className={`border-t-2 pt-2 text-sm ${active === t.kind ? "border-kia-red font-bold" : "border-transparent text-ash"}`}
            >
              {t.label} ({data?.[t.list].length ?? 0})
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, phone, reference…"
          className="w-full max-w-xs border border-midnight/20 bg-white px-3 py-2 text-sm"
        />
      </div>

      {!data ? (
        <Notice>Loading leads…</Notice>
      ) : rows.length === 0 ? (
        <Notice>{q ? "No matches." : "Nothing here yet."}</Notice>
      ) : (
        <ul className="space-y-3">
          {rows.map((r) => {
            const [heading, ...rest] = tab.detail(r);
            const path = `/leads/${tab.kind}/${r.id}`;
            return (
              <li key={`${tab.kind}-${r.id}`} className="grid gap-4 border border-midnight/15 bg-white p-5 md:grid-cols-12">
                <div className="md:col-span-4">
                  <span className="text-xs font-bold text-kia-red">{r.referenceCode ?? new Date(r.createdAt!).toLocaleDateString("en-GB")}</span>
                  <p className="mt-1 font-bold">{r.customerName ?? r.name}</p>
                  <p className="text-xs text-ash">{[r.phone, r.email].filter(Boolean).join(" · ")}</p>
                </div>
                <div className="text-sm md:col-span-4">
                  <p className="font-bold">{heading}</p>
                  {rest.filter(Boolean).map((line) => (
                    <p key={line} className="mt-1 text-xs text-midnight/75">
                      {line}
                    </p>
                  ))}
                </div>
                <div className="flex flex-col gap-2 text-xs md:col-span-4">
                  {tab.statuses.length > 0 && (
                    <>
                      <select
                        aria-label="Status"
                        value={r.status}
                        onChange={(e) => change(() => api(path, "PATCH", { status: e.target.value }), "Lead updated.")}
                        className="border border-midnight/20 bg-white px-3 py-1.5 font-bold"
                      >
                        {tab.statuses.map((s) => (
                          <option key={s} value={s}>
                            {s.replace("_", " ")}
                          </option>
                        ))}
                      </select>
                      <input
                        aria-label="Notes"
                        defaultValue={r.internalNotes}
                        placeholder="Notes (saved when you leave the box)"
                        onBlur={(e) =>
                          e.target.value !== r.internalNotes &&
                          change(() => api(path, "PATCH", { internalNotes: e.target.value }), "Note saved.")
                        }
                        className="border border-midnight/15 px-3 py-1.5"
                      />
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => window.confirm("Delete this lead for good?") && change(() => api(path, "DELETE"), "Deleted.")}
                    className="self-end font-bold text-kia-red underline"
                  >
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
