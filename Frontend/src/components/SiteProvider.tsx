"use client";

/* Hands the content the server read to the components that run in the browser. */
import { createContext, useContext, type ReactNode } from "react";
import type { SiteContent } from "@/lib/site-content";

const SiteContext = createContext<SiteContent | null>(null);

export function useSite() {
  const site = useContext(SiteContext);
  if (!site) throw new Error("useSite needs a SiteProvider above it.");
  return site;
}

export function SiteProvider({ content, children }: { content: SiteContent; children: ReactNode }) {
  return <SiteContext.Provider value={content}>{children}</SiteContext.Provider>;
}
