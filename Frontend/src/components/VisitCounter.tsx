"use client";

/* Tells the CMS which page was opened, for the dashboard. No cookies are used. */
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function VisitCounter() {
  const path = usePathname();
  useEffect(() => {
    if (path.startsWith("/admin")) return;
    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path, referrer: document.referrer || undefined }),
      keepalive: true,
    }).catch(() => {});
  }, [path]);
  return null;
}
