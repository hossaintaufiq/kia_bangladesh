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
import ContentEditor from "./ContentEditor";
import { SECTIONS } from "@/data/admin-sections";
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
  | "settings"
  | (string & {});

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

  const page = (id: string) => ({ id, label: SECTIONS.find((s) => s.id === id)!.label });
  const badge = (stats?.newTestDrives ?? 0) + (stats?.newServices ?? 0) + (stats?.newInquiries ?? 0);
  const navGroups: { name: string; items: { id: AdminSection; label: string; badge?: number }[] }[] = [
    {
      name: "Overview",
      items: [
        { id: "overview", label: "Dashboard" },
        { id: "leads", label: "Lead CRM Inbox", badge },
      ],
    },
    {
      name: "Catalogue",
      items: [{ id: "vehicles", label: "Vehicles & Specs" }, page("brochures"), { id: "newsroom", label: "Newsroom" }],
    },
    { name: "Pages", items: ["home", "brand", "discover", "design", "innovation", "service"].map(page) },
    {
      name: "Website",
      items: [
        { id: "content", label: "Site Content & Settings" },
        page("navigation"),
        page("booking"),
        page("seo"),
        page("media"),
        { id: "users", label: "Users & RBAC" },
      ],
    },
  ];
  const navItems = navGroups.flatMap((g) => g.items);
  const title = navItems.find((i) => i.id === section)?.label ?? "Settings";
  const editor = SECTIONS.find((s) => s.id === section);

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

        <nav className="flex-1 px-3 py-4">
          {navGroups.map((group) => (
            <div key={group.name} className="mb-4">
              <p className="px-4 pb-1 text-[11px] font-bold uppercase tracking-widest text-white/45">{group.name}</p>
          {group.items.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm transition-colors ${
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
            </div>
          ))}
        </nav>

      </aside>

      {/* Top bar and content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar title={title} profile={profile} notices={overview?.website.attention ?? []} onSettings={() => setSection("settings")} />
        <main className="flex-1 overflow-auto p-4 md:p-6">
          {section === "overview" && overview && <Dashboard data={overview} />}

          {section === "vehicles" && <VehiclesManager />}
          {section === "leads" && <LeadsManager />}
          {section === "newsroom" && <NewsManager />}
          {section === "content" && <SiteContentManager />}
          {section === "users" && <UsersManager />}
          {section === "settings" && <Settings profile={profile} />}
          {editor && <ContentEditor key={editor.id} section={editor} />}
        </main>
      </div>
    </div>
  );
}
