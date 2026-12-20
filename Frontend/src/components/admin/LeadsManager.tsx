"use client";

import { adminFetch } from "@/data/admin";
import { useCallback, useEffect, useState } from "react";

type LeadTab = "test-drives" | "services" | "inquiries";

type TestDriveRow = {
  id: number;
  referenceCode: string;
  vehicleName: string;
  trimName: string;
  preferredDate: string;
  timeSlot: string;
  customerName: string;
  phone: string;
  email: string;
  status: string;
  internalNotes: string;
  createdAt: string;
};

type ServiceRow = {
  id: number;
  referenceCode: string;
  model: string;
  serviceType: string;
  preferredDate: string;
  registrationNo: string;
  customerName: string;
  phone: string;
  email: string;
  customerNotes: string;
  status: string;
  internalNotes: string;
  createdAt: string;
};

type InquiryRow = {
  id: number;
  referenceCode: string;
  topic: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  status: string;
  internalNotes: string;
  createdAt: string;
};

export default function LeadsManager() {
  const [tab, setTab] = useState<LeadTab>("test-drives");
  const [testDrives, setTestDrives] = useState<TestDriveRow[]>([]);
  const [services, setServices] = useState<ServiceRow[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await adminFetch("/api/admin/leads?type=all");
    if (res.ok) {
      const data = await res.json();
      setTestDrives(data.testDrives || []);
      setServices(data.services || []);
      setInquiries(data.inquiries || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  const updateLead = async (
    type: LeadTab,
    id: number,
    patch: { status?: string; internalNotes?: string },
  ) => {
    const res = await adminFetch("/api/admin/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, id, ...patch }),
    });
    if (res.ok) {
      setToast("Lead updated.");
      setTimeout(() => setToast(null), 2500);
      await load();
    }
  };

  const q = query.trim().toLowerCase();
  const filteredTd = testDrives.filter(
    (r) =>
      !q ||
      [r.referenceCode, r.customerName, r.phone, r.vehicleName, r.status]
        .join(" ")
        .toLowerCase()
        .includes(q),
  );
  const filteredSvc = services.filter(
    (r) =>
      !q ||
      [r.referenceCode, r.customerName, r.phone, r.model, r.serviceType, r.status]
        .join(" ")
        .toLowerCase()
        .includes(q),
  );
  const filteredInq = inquiries.filter(
    (r) =>
      !q ||
      [r.referenceCode, r.name, r.phone, r.topic, r.message, r.status]
        .join(" ")
        .toLowerCase()
        .includes(q),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-midnight">
            Lead CRM Inbox
          </h2>
          <p className="text-sm text-ash">
            Live submissions from Book a Test Drive, Service Appointments, and
            Showroom Contact &amp; Corporate Inquiries.
          </p>
        </div>

        <a
          href={`/api/admin/leads?type=${tab}&format=csv`}
          className="btn btn-sm btn-dark"
        >
          Export CSV
        </a>
      </div>

      {toast && (
        <div className="border-l-4 border-kia-red bg-white px-4 py-2.5 text-sm font-bold text-midnight shadow-sm">
          {toast}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-midnight/15 pb-4">
        <div className="flex flex-wrap gap-6">
          {[
            { id: "test-drives" as const, label: `Test Drives (${testDrives.length})` },
            { id: "services" as const, label: `Service Bookings (${services.length})` },
            { id: "inquiries" as const, label: `Contact & Corporate (${inquiries.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`relative pt-2 text-sm ${
                tab === t.id ? "font-bold text-midnight" : "text-ash hover:text-midnight"
              }`}
            >
              <span
                aria-hidden
                className={`absolute inset-x-0 top-0 h-[2px] ${
                  tab === t.id ? "bg-kia-red" : "bg-transparent"
                }`}
              />
              {t.label}
            </button>
          ))}
        </div>

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, phone, reference..."
          className="w-full max-w-xs border border-midnight/20 bg-white px-3 py-2 text-sm"
        />
      </div>

      {loading ? (
        <div className="bg-white p-8 text-center text-sm text-ash">
          Loading leads...
        </div>
      ) : tab === "test-drives" ? (
        <div className="space-y-3">
          {filteredTd.length === 0 ? (
            <p className="bg-white p-8 text-center text-sm text-ash">
              No test drive bookings yet.
            </p>
          ) : (
            filteredTd.map((r) => (
              <div
                key={r.id}
                className="grid gap-4 border border-midnight/15 bg-white p-5 md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <span className="text-xs font-bold text-kia-red">
                    {r.referenceCode}
                  </span>
                  <p className="mt-1 text-base font-bold text-midnight">
                    {r.customerName}
                  </p>
                  <p className="text-xs text-ash">
                    {r.phone} · {r.email}
                  </p>
                </div>
                <div className="md:col-span-4 text-sm">
                  <p className="font-bold text-midnight">
                    Kia {r.vehicleName} ({r.trimName})
                  </p>
                  <p className="text-xs text-ash">
                    Preferred: {r.preferredDate} · {r.timeSlot}
                  </p>
                </div>
                <div className="flex flex-col gap-2 md:col-span-4">
                  <select
                    value={r.status}
                    onChange={(e) =>
                      updateLead("test-drives", r.id, { status: e.target.value })
                    }
                    className="border border-midnight/20 bg-white px-3 py-1.5 text-xs font-bold"
                  >
                    <option value="new">New</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <input
                    defaultValue={r.internalNotes}
                    placeholder="Advisor notes (blur to save)..."
                    onBlur={(e) =>
                      updateLead("test-drives", r.id, {
                        internalNotes: e.target.value,
                      })
                    }
                    className="border border-midnight/15 px-3 py-1.5 text-xs"
                  />
                </div>
              </div>
            ))
          )}
        </div>
      ) : tab === "services" ? (
        <div className="space-y-3">
          {filteredSvc.length === 0 ? (
            <p className="bg-white p-8 text-center text-sm text-ash">
              No service appointments yet.
            </p>
          ) : (
            filteredSvc.map((r) => (
              <div
                key={r.id}
                className="grid gap-4 border border-midnight/15 bg-white p-5 md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <span className="text-xs font-bold text-kia-red">
                    {r.referenceCode}
                  </span>
                  <p className="mt-1 text-base font-bold text-midnight">
                    {r.customerName}
                  </p>
                  <p className="text-xs text-ash">
                    {r.phone} {r.email ? `· ${r.email}` : ""}
                  </p>
                </div>
                <div className="md:col-span-4 text-sm">
                  <p className="font-bold text-midnight">
                    Kia {r.model} — {r.serviceType}
                  </p>
                  <p className="text-xs text-ash">
                    Date: {r.preferredDate}{" "}
                    {r.registrationNo ? `· Reg: ${r.registrationNo}` : ""}
                  </p>
                  {r.customerNotes && (
                    <p className="mt-1 text-xs text-midnight/75">
                      “{r.customerNotes}”
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-2 md:col-span-4">
                  <select
                    value={r.status}
                    onChange={(e) =>
                      updateLead("services", r.id, { status: e.target.value })
                    }
                    className="border border-midnight/20 bg-white px-3 py-1.5 text-xs font-bold"
                  >
                    <option value="new">New</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="in_workshop">In Workshop</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <input
                    defaultValue={r.internalNotes}
                    placeholder="Workshop notes (blur to save)..."
                    onBlur={(e) =>
                      updateLead("services", r.id, {
                        internalNotes: e.target.value,
                      })
                    }
                    className="border border-midnight/15 px-3 py-1.5 text-xs"
                  />
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredInq.length === 0 ? (
            <p className="bg-white p-8 text-center text-sm text-ash">
              No contact inquiries yet.
            </p>
          ) : (
            filteredInq.map((r) => (
              <div
                key={r.id}
                className="grid gap-4 border border-midnight/15 bg-white p-5 md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <span className="text-xs font-bold text-kia-red">
                    {r.referenceCode}
                  </span>
                  <p className="mt-1 text-base font-bold text-midnight">
                    {r.name}
                  </p>
                  <p className="text-xs text-ash">
                    {r.phone} · {r.email}
                  </p>
                </div>
                <div className="md:col-span-4 text-sm">
                  <p className="font-bold text-midnight">{r.topic}</p>
                  <p className="mt-1 text-xs text-midnight/80">{r.message}</p>
                </div>
                <div className="flex flex-col gap-2 md:col-span-4">
                  <select
                    value={r.status}
                    onChange={(e) =>
                      updateLead("inquiries", r.id, { status: e.target.value })
                    }
                    className="border border-midnight/20 bg-white px-3 py-1.5 text-xs font-bold"
                  >
                    <option value="new">New</option>
                    <option value="replied">Replied</option>
                    <option value="closed">Closed</option>
                  </select>
                  <input
                    defaultValue={r.internalNotes}
                    placeholder="Follow-up notes (blur to save)..."
                    onBlur={(e) =>
                      updateLead("inquiries", r.id, {
                        internalNotes: e.target.value,
                      })
                    }
                    className="border border-midnight/15 px-3 py-1.5 text-xs"
                  />
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
