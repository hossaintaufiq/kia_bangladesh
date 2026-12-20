"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import VehiclesManager from "./VehiclesManager";
import LeadsManager from "./LeadsManager";
import NewsManager from "./NewsManager";
import SiteContentManager from "./SiteContentManager";
import UsersManager from "./UsersManager";
import { adminFetch, type Overview } from "@/data/admin";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import Settings from "./Settings";
import { useProfile } from "./profile";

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
  | "users"
  | "settings";

export default function AdminShell() {
  const [section, setSection] = useState<AdminSection>("overview");
  const [stats, setStats] = useState<OverviewStats | null>(null);
  const [overview, setOverview] = useState<Overview | null>(null);


  const profile = useProfile();

  useEffect(() => {
    adminFetch("/api/admin/overview")
      .then((res) => res.json())
      .then((data) => {
        setStats(data.stats);
        setOverview(data);
      });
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
  const title = navItems.find((i) => i.id === section)?.label ?? "Settings";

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

      </aside>

      {/* Top bar and content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar title={title} profile={profile} notices={overview?.website.attention ?? []} onSettings={() => setSection("settings")} />
        <main className="flex-1 overflow-auto p-4 md:p-6">
          <p role="note" className="mb-6 border-l-4 border-amber-500 bg-amber-50 px-4 py-3 text-xs font-bold text-amber-950">
            Preview: no backend is connected yet, so changes are not saved.
          </p>
          {section === "overview" && overview && <Dashboard data={overview} />}

          {section === "vehicles" && <VehiclesManager />}
          {section === "leads" && <LeadsManager />}
          {section === "newsroom" && <NewsManager />}
          {section === "content" && <SiteContentManager />}
          {section === "users" && <UsersManager />}
          {section === "settings" && <Settings profile={profile} />}
        </main>
      </div>
    </div>
  );
}
