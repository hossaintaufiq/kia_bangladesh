"use client";

import { useState } from "react";
import Link from "next/link";
import type { Profile } from "@/data/admin";
import Notifications, { type Notice } from "./Notifications";

const ITEM = "block w-full px-4 py-2.5 text-left text-sm hover:bg-midnight/5";

export default function TopBar({
  title,
  onMenu,
  profile,
  notices,
  onSettings,
  onSignOut,
}: {
  title: string;
  onMenu: () => void;
  profile: Profile;
  notices: Notice[];
  onSettings: () => void;
  onSignOut: () => void;
}) {
  const [open, setOpen] = useState(false);
  const settings = () => {
    setOpen(false);
    onSettings();
  };

  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-midnight/10 bg-white px-4 md:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <button type="button" onClick={onMenu} aria-label="Open menu" className="-ml-2 flex h-11 w-11 shrink-0 items-center justify-center lg:hidden">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="h-6 w-6" aria-hidden>
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
        <p className="truncate text-base font-bold">{title}</p>
      </div>
      <div className="flex items-center gap-1">
        <Link href="/" target="_blank" className="hidden px-3 py-2 text-sm text-midnight/75 hover:text-midnight sm:block">
          Live Site ↗
        </Link>
        <button type="button" onClick={settings} className="hidden items-center gap-2 px-3 py-2 text-sm sm:flex text-midnight/75 hover:text-midnight">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="h-5 w-5" aria-hidden>
            <path d="M4 7h10m4 0h2M4 17h2m4 0h10M16 5v4M8 15v4" />
          </svg>
          Settings
        </button>

        <Notifications notices={notices} />

        <div
          className="relative ml-2"
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Your profile"
            className="flex items-center gap-2 py-1 pl-1 pr-2 text-sm"
          >
            <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-midnight text-sm font-bold text-white">
              {profile.name.trim().charAt(0).toUpperCase() || "A"}
            </span>
            <span className="hidden font-bold md:inline">{profile.name}</span>
            <span aria-hidden>▾</span>
          </button>

          {open && (
            <div className="absolute right-0 top-full z-20 mt-2 w-64 border border-midnight/15 bg-white shadow-lg">
              <div className="border-b border-midnight/10 px-4 py-3">
                <p className="truncate text-sm font-bold">{profile.name}</p>
                <p className="truncate text-xs text-ash">{profile.email}</p>
                <p className="mt-1 text-xs text-ash">Super Admin</p>
              </div>
              <button type="button" onClick={settings} className={ITEM}>
                Profile & Settings
              </button>
              <button type="button" onClick={onSignOut} className={`${ITEM} border-t border-midnight/10`}>
                Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
