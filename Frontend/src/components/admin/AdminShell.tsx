"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import VehiclesManager from "./VehiclesManager";
import LeadsManager from "./LeadsManager";
import NewsManager from "./NewsManager";
import SiteContentManager from "./SiteContentManager";
import UsersManager from "./UsersManager";
import type { UserRole } from "@/db/schema";

type SessionUser = {
  id: number;
  email: string;
  name: string;
  role: UserRole;
};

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
  const [user, setUser] = useState<SessionUser | null>(null);
  const [dbHealth, setDbHealth] = useState<{ connected: boolean; error?: string }>({
    connected: false,
  });
  const [checking, setChecking] = useState(true);
  const [section, setSection] = useState<AdminSection>("overview");
  const [stats, setStats] = useState<OverviewStats | null>(null);

  // Login form state
  const [email, setEmail] = useState("admin@kiabangladesh.com");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    let dead = false;
    fetch("/api/admin/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (dead) return;
        setUser(data.user || null);
        setDbHealth(data.db || { connected: false });
      })
      .catch(() => {
        if (!dead) setUser(null);
      })
      .finally(() => {
        if (!dead) setChecking(false);
      });
    return () => {
      dead = true;
    };
  }, []);

  useEffect(() => {
    if (!user) return;
    let dead = false;
    fetch("/api/admin/overview")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (dead || !data) return;
        setStats(data.stats);
        setDbHealth(data.db);
      })
      .catch(() => {});
    return () => {
      dead = true;
    };
  }, [user]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setSigningIn(true);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok && data.user) {
        setUser(data.user);
        setPassword("");
      } else {
        setLoginError(data.error || "Sign in failed.");
      }
    } catch {
      setLoginError("Network error while signing in.");
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    setUser(null);
    setStats(null);
  };

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-midnight text-white">
        <p className="text-sm font-light tracking-wider text-white/70">
          Loading Kia Bangladesh CMS...
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-midnight px-6 py-16 text-white">
        <div className="w-full max-w-md bg-white p-8 text-midnight shadow-2xl md:p-12">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-kia-red">
              Kia Bangladesh CMS
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                dbHealth.connected
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-900"
              }`}
            >
              {dbHealth.connected ? "PostgreSQL Connected" : "DB Not Connected"}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-light tracking-tight">
            Admin Sign In
          </h1>
          <p className="mt-2 text-sm font-light text-ash">
            Meghna Automobiles Ltd. — Content &amp; Lead Management Portal
          </p>

          {!dbHealth.connected && (
            <div className="mt-5 border-l-4 border-amber-500 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
              <p className="font-bold">PostgreSQL setup required to sign in:</p>
              <ol className="mt-1.5 list-decimal space-y-1 pl-4">
                <li>
                  Set <code>DATABASE_URL</code> in <code>.env</code> (or run{" "}
                  <code>docker compose up -d db</code>)
                </li>
                <li>
                  Run <code>npm run db:push &amp;&amp; npm run db:seed</code>
                </li>
              </ol>
            </div>
          )}

          {loginError && (
            <div className="mt-5 border-l-4 border-kia-red bg-red-50 px-4 py-3 text-xs font-bold text-red-900">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-bold uppercase tracking-wider text-ash"
              >
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full border border-midnight/20 px-4 py-3 text-sm focus:border-midnight focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold uppercase tracking-wider text-ash"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="mt-1.5 w-full border border-midnight/20 px-4 py-3 text-sm focus:border-midnight focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={signingIn}
              className="btn btn-dark w-full"
            >
              {signingIn ? "Signing in..." : "Sign in to CMS"}
            </button>
          </form>

          <div className="mt-8 border-t border-midnight/10 pt-5 text-center">
            <Link
              href="/"
              className="text-xs font-bold text-ash hover:text-midnight hover:underline"
            >
              ← Return to Kia Bangladesh public website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems: { id: AdminSection; label: string; badge?: number; adminOnly?: boolean }[] = [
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
    { id: "users", label: "Users & RBAC", adminOnly: true },
  ];

  return (
    <div className="flex min-h-screen bg-stone text-midnight">
      {/* Midnight Kia Sidebar */}
      <aside className="flex w-64 shrink-0 flex-col bg-midnight text-white">
        <div className="border-b border-white/15 px-6 py-6">
          <Link href="/" className="inline-block">
            <Logo />
          </Link>
          <p className="mt-3 text-[11px] font-bold uppercase tracking-widest text-white/55">
            Kia Bangladesh CMS
          </p>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-6">
          {navItems
            .filter((item) => !item.adminOnly || user.role === "super_admin")
            .map((item) => {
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
          <p className="font-bold text-white">{user.name}</p>
          <p className="mt-0.5 text-white/60">{user.role.replace("_", " ")}</p>
          <div className="mt-4 flex items-center justify-between">
            <Link
              href="/"
              target="_blank"
              className="text-white/75 underline hover:text-white"
            >
              Live site ↗
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="font-bold text-white/80 hover:text-white"
            >
              Sign out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto p-6 md:p-10">
        <div className="mx-auto max-w-6xl">
          {section === "overview" && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-kia-red">
                    Meghna Automobiles Ltd.
                  </p>
                  <h1 className="mt-1 text-3xl font-light tracking-tight text-midnight">
                    Welcome back, {user.name}
                  </h1>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                  PostgreSQL Online
                </span>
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
          {section === "users" && user.role === "super_admin" && <UsersManager />}
        </div>
      </main>
    </div>
  );
}
