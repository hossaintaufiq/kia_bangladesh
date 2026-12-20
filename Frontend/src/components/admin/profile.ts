"use client";

import { useMemo, useSyncExternalStore } from "react";

/* There is no sign-in yet: the profile is a display name kept in this browser. */
export type Profile = { name: string; email: string };

const KEY = "kia-admin-profile";
const EVENT = "kia-admin-profile";
const DEFAULT: Profile = { name: "Admin", email: "admin@kiabangladesh.com" };

function subscribe(change: () => void) {
  window.addEventListener(EVENT, change);
  window.addEventListener("storage", change);
  return () => {
    window.removeEventListener(EVENT, change);
    window.removeEventListener("storage", change);
  };
}

export function useProfile(): Profile {
  const raw = useSyncExternalStore(subscribe, () => localStorage.getItem(KEY), () => null);
  return useMemo(() => {
    try {
      return raw ? { ...DEFAULT, ...JSON.parse(raw) } : DEFAULT;
    } catch {
      return DEFAULT;
    }
  }, [raw]);
}

export function saveProfile(profile: Profile) {
  localStorage.setItem(KEY, JSON.stringify(profile));
  window.dispatchEvent(new Event(EVENT));
}
