"use client";

import { useSite } from "@/components/SiteProvider";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Soon } from "../ComingSoon";
import Logo from "../Logo";
import { LEGAL } from "@/lib/content";

// Sizes and opacities follow the Kia Web Style Guide 2.0, pages 84-87.
const LINK =
  "text-base font-normal text-white/60 underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:text-white hover:decoration-current focus-visible:text-white focus-visible:decoration-current lg:text-sm";
const HEADING = "text-base font-bold text-white lg:text-sm";

const ICONS: Record<string, string> = {
  Facebook: "M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v1.8H7.8v3.2h2.7V21.5H14v-9.8h2.7l.4-3.2H14Z",
  Instagram: "M7.5 2.5h9a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-9a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3v-9a3 3 0 0 0-3-3h-9ZM12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5-3.4a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z",
  YouTube: "M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.2V8.8l5.2 3.2-5.2 3.2Z",
  LinkedIn: "M4.9 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM3.2 8.6h3.4V21H3.2V8.6Zm5.6 0H12v1.7c.5-.9 1.7-2 3.6-2 3.8 0 4.5 2.5 4.5 5.7v7h-3.4v-6.2c0-1.5 0-3.3-2-3.3s-2.4 1.6-2.4 3.2V21H8.8V8.6Z",
};

const NAMES: Record<string, string> = { pv5: "PV5" };
const crumbName = (part: string) =>
  NAMES[part] ??
  part.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

function LegalLinks() {
  return (
    <>
      {LEGAL.map((label) => (
        <li key={label}>
          <Soon label={label} className={`${LINK} text-left`}>
            {label}
          </Soon>
        </li>
      ))}
      <li>
        <Link href="/showroom#contact" className={LINK}>
          Contact Us
        </Link>
      </li>
    </>
  );
}

export default function Footer() {
  const { footerGroups: FOOTER_GROUPS, social: SOCIAL, company: KIA_BD } = useSite();
  const parts = (usePathname() ?? "").split("/").filter(Boolean);
  const columns = [
    ...FOOTER_GROUPS.map((g) => ({
      title: g.title,
      items: g.links.map((l) => (
        <li key={l.label}>
          <Link href={l.href} className={LINK}>
            {l.label}
          </Link>
        </li>
      )),
    })),
    { title: "Legal", items: <LegalLinks /> },
  ];

  return (
    <footer className="bg-midnight pb-[45px] pt-10 text-white lg:pt-20">
      <div className="mx-auto max-w-[1600px] px-6 min-[375px]:px-[31px] md:px-16 lg:px-12">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-10 text-sm text-white/40">
              Kia in <span className="ml-1 font-bold text-white">Bangladesh</span>
            </p>
            <ul className="mt-[5px] -ml-2.5 flex">
              {SOCIAL.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="block p-2.5 text-white transition-opacity hover:opacity-60"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
                      <path d={ICONS[s.label]} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Desktop: four open columns */}
          <div className="hidden grid-cols-4 gap-8 pt-14 lg:col-span-8 lg:grid">
            {columns.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <p className={HEADING}>{c.title}</p>
                <ul className="mt-4 space-y-2.5">{c.items}</ul>
              </nav>
            ))}
          </div>

          {/* Tablet and phone: one drop-down per column */}
          <div className="mt-10 border-t border-white/20 lg:hidden">
            {columns.map((c) => (
              <details key={c.title} className="group border-b border-white/20">
                <summary className="flex cursor-pointer list-none items-center justify-between py-5 [&::-webkit-details-marker]:hidden">
                  <span className={HEADING}>{c.title}</span>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden>
                    <path d="M5 7.5 10 12.5l5-5" />
                  </svg>
                </summary>
                <ul className="space-y-4 pb-6">{c.items}</ul>
              </details>
            ))}
          </div>
        </div>

        {/* Breadcrumbs, enquiries and copyright */}
        <div className="mt-10 flex flex-col gap-6 text-sm text-white/40 lg:mt-[60px] lg:flex-row lg:items-center lg:justify-between lg:border-t lg:border-white/20 lg:pt-6">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2">
              <li className="flex items-center gap-2">
                <svg viewBox="0 0 16 16" fill="currentColor" className="h-3 w-3" aria-hidden>
                  <path d="M8 1 1 7h2v7h10V7h2L8 1Z" />
                </svg>
                <Link href="/" className="hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              {parts.map((part, i) => (
                <li key={part} className="flex items-center gap-2">
                  <span aria-hidden>&rsaquo;</span>
                  {i === parts.length - 1 ? (
                    <span aria-current="page">{crumbName(part)}</span>
                  ) : (
                    <Link href={`/${parts.slice(0, i + 1).join("/")}`} className="hover:text-white hover:underline">
                      {crumbName(part)}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <div className="flex flex-col gap-3 lg:flex-row lg:gap-8">
            <p>
              For enquiries call:{" "}
              <a href={KIA_BD.primaryPhoneHref} className="hover:text-white hover:underline">
                {KIA_BD.primaryPhone}
              </a>
            </p>
            <p>
              © 2026 {KIA_BD.brand} ({KIA_BD.distributor})
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
