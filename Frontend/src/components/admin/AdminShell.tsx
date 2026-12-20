"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import VehiclesManager from "./VehiclesManager";
import LeadsManager from "./LeadsManager";
import NewsManager from "./NewsManager";
import SiteContentManager from "./SiteContentManager";
import UsersManager from "./UsersManager";
import BrochureManager from "./BrochureManager";
import MediaLibrary from "./MediaLibrary";
import Login from "./Login";
import { api, SIGNED_OUT, type Overview, type Profile } from "@/data/admin";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import Settings from "./Settings";
import ContentEditor from "./ContentEditor";

/* Sections made of page lists. */
const PAGES: Record<string, string> = {
  home: "Home Page",
  brand: "Brand Page",
  discover: "Discover Kia",
  design: "Design Page",
  innovation: "Innovation Page",
  service: "Service Page",
  navigation: "Menus & Footer",
  booking: "Booking Options",
  seo: "Page Titles & SEO",
};

export default function AdminShell() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null);

  useEffect(() => {
    api("/auth/me").then(
      () => setSignedIn(true),
      () => setSignedIn(false),
    );
    const signOut = () => setSignedIn(false);
    window.addEventListener(SIGNED_OUT, signOut);
    return () => window.removeEventListener(SIGNED_OUT, signOut);
  }, []);

  if (signedIn === null) return <div className="min-h-screen bg-midnight" />;
  if (!signedIn) return <Login onSignedIn={() => setSignedIn(true)} />;
  return <Panel onSignOut={() => api("/auth/logout", "POST").finally(() => setSignedIn(false))} />;
}

function Panel({ onSignOut }: { onSignOut: () => void }) {
  const [section, setSection] = useState("overview");
  // Below laptop width the sidebar is a drawer.
  const [menuOpen, setMenuOpen] = useState(false);
  const [overview, setOverview] = useState<Overview | null>(null);
  const [profile, setProfile] = useState<Profile>({ name: "Admin", email: "" });

  useEffect(() => {
    api<{ profile: Profile }>("/profile").then((d) => setProfile(d.profile), () => {});
  }, []);

  // Read again on each change of section, so counts and reminders stay current.
  useEffect(() => {
    api<Overview>("/overview").then(setOverview, () => {});
  }, [section]);

  const stats = overview?.stats;
  const page = (id: string) => ({ id, label: PAGES[id]! });
  const badge = (stats?.newTestDrives ?? 0) + (stats?.newServices ?? 0) + (stats?.newInquiries ?? 0);
  const navGroups: { name: string; items: { id: string; label: string; badge?: number }[] }[] = [
    {
      name: "Overview",
      items: [
        { id: "overview", label: "Dashboard" },
        { id: "leads", label: "Lead CRM Inbox", badge },
      ],
    },
    {
      name: "Catalogue",
      items: [
        { id: "vehicles", label: "Vehicles & Specs" },
        { id: "brochures", label: "Brochures" },
        { id: "newsroom", label: "Newsroom" },
      ],
    },
    { name: "Pages", items: ["home", "brand", "discover", "design", "innovation", "service"].map(page) },
    {
      name: "Website",
      items: [
        { id: "content", label: "Site Content & Settings" },
        page("navigation"),
        page("booking"),
        page("seo"),
        { id: "media", label: "Media Library" },
        { id: "users", label: "Users & RBAC" },
      ],
    },
  ];
  const navItems = navGroups.flatMap((g) => g.items);
  const title = navItems.find((i) => i.id === section)?.label ?? "Settings";

  return (
    <div className="flex h-dvh overflow-hidden bg-stone text-midnight">
      {menuOpen && (
        <div aria-hidden onClick={() => setMenuOpen(false)} className="fixed inset-0 z-30 bg-midnight/50 lg:hidden" />
      )}
      {/* Midnight Kia Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col overflow-y-auto bg-midnight text-white transition-[translate,visibility] duration-300 lg:visible lg:static lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "invisible -translate-x-full"
        }`}
      >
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
                  onClick={() => {
                    setSection(item.id);
                    setMenuOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm pointer-coarse:py-3 transition-colors ${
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
        <TopBar
          title={title}
          onMenu={() => setMenuOpen(true)}
          profile={profile}
          notices={overview?.website.attention ?? []}
          onSettings={() => setSection("settings")}
          onSignOut={onSignOut}
        />
        <main className="flex-1 overflow-auto p-4 md:p-6">
          {section === "overview" && overview && <Dashboard data={overview} />}
          {section === "vehicles" && <VehiclesManager />}
          {section === "brochures" && <BrochureManager />}
          {section === "leads" && <LeadsManager />}
          {section === "newsroom" && <NewsManager />}
          {section === "content" && <SiteContentManager />}
          {section === "media" && <MediaLibrary />}
          {section === "users" && <UsersManager />}
          {section === "settings" && <Settings key={profile.email} profile={profile} onSaved={setProfile} />}
          {section in PAGES && <ContentEditor key={section} section={section} />}
        </main>
      </div>
    </div>
  );
}
