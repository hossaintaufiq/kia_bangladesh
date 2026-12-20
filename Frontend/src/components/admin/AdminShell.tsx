"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import VehiclesManager from "./VehiclesManager";
import LeadsManager from "./LeadsManager";
import NewsManager from "./NewsManager";
import SiteContentManager from "./SiteContentManager";
import UsersManager from "./UsersManager";
import { adminFetch } from "@/data/admin";

type OverviewStats = {
  vehicles: number;
  trims: number;
  news: number;
  newTestDrives: number;
  newServices: number;
  newInquiries: number;
};

type AdminSection =
  | "overview"
  | "vehicles"
  | "leads"
  | "newsroom"
  | "content"
  | "users";

export default function AdminShell() {
  const [section, setSection] = useState<AdminSection>("overview");
  const [stats, setStats] = useState<OverviewStats | null>(null);


  useEffect(() => {
    adminFetch("/api/admin/overview")
      .then((res) => res.json())
      .then((data) => setStats(data.stats));
  }, []);

  const navItems: { id: AdminSection; label: string; badge?: number }[] = [
    { id: "overview", label: "Dashboard" },
    { id: "vehicles", label: "Vehicles & Specs" },
    {
      id: "leads",
      label: "Lead CRM Inbox",
      badge:
        (stats?.newTestDrives ?? 0) +
        (stats?.newServices ?? 0) +
        (stats?.newInquiries ?? 0),
    },
    { id: "newsroom", label: "Newsroom" },
    { id: "content", label: "Site Content & Settings" },
    { id: "users", label: "Users & RBAC" },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-stone text-midnight">
      {/* Midnight Kia Sidebar */}
      <aside className="flex w-64 shrink-0 flex-col overflow-y-auto bg-midnight text-white">
        <div className="border-b border-white/15 px-6 py-6">
          <Link href="/" className="inline-block">
            <Logo />
          </Link>
          <p className="mt-3 text-[11px] font-bold uppercase tracking-widest text-white/55">
            Kia Bangladesh CMS
          </p>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-6">
          {navItems.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm transition-colors ${
                    active
                      ? "border-l-2 border-kia-red bg-white/10 font-bold text-white"
                      : "border-l-2 border-transparent font-light text-white/70 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge ? (
                    <span className="rounded-full bg-kia-red px-2 py-0.5 text-[10px] font-bold text-white">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
        </nav>

        <div className="border-t border-white/15 p-5 text-xs">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              target="_blank"
              className="text-white/75 underline hover:text-white"
            >
              Live site ↗
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto p-6 md:p-10">
        <div className="mx-auto max-w-6xl">
          <p role="note" className="mb-6 border-l-4 border-amber-500 bg-amber-50 px-4 py-3 text-xs font-bold text-amber-950">
            Preview: no backend is connected yet, so changes are not saved.
          </p>
          {section === "overview" && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
                    Meghna Automobiles Ltd.
                  </p>
                  <h1 className="mt-1 text-3xl font-light tracking-tight text-midnight">
                    Dashboard
                  </h1>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    label: "Vehicles in Lineup",
                    value: stats?.vehicles ?? "—",
                    target: "vehicles" as const,
                  },
                  {
                    label: "Total Configured Trims",
                    value: stats?.trims ?? "—",
                    target: "vehicles" as const,
                  },
                  {
                    label: "Newsroom Articles",
                    value: stats?.news ?? "—",
                    target: "newsroom" as const,
                  },
                  {
                    label: "New Test Drive Requests",
                    value: stats?.newTestDrives ?? "—",
                    target: "leads" as const,
                    highlight: true,
                  },
                  {
                    label: "New Service Bookings",
                    value: stats?.newServices ?? "—",
                    target: "leads" as const,
                    highlight: true,
                  },
                  {
                    label: "New Showroom / Corporate Inquiries",
                    value: stats?.newInquiries ?? "—",
                    target: "leads" as const,
                    highlight: true,
                  },
                ].map((kpi) => (
                  <button
                    key={kpi.label}
                    type="button"
                    onClick={() => setSection(kpi.target)}
                    className="border-t-2 border-midnight bg-white p-6 text-left transition-shadow hover:shadow-md"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-ash">
                      {kpi.label}
                    </p>
                    <p
                      className={`mt-3 text-4xl font-light tracking-tight ${
                        kpi.highlight && Number(kpi.value) > 0
                          ? "font-bold text-kia-red"
                          : "text-midnight"
                      }`}
                    >
                      {kpi.value}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {section === "vehicles" && <VehiclesManager />}
          {section === "leads" && <LeadsManager />}
          {section === "newsroom" && <NewsManager />}
          {section === "content" && <SiteContentManager />}
          {section === "users" && <UsersManager />}
        </div>
      </main>
    </div>
  );
}
