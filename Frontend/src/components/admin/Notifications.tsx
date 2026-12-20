"use client";

import { useState } from "react";

export type Notice = { level: string; title: string; text: string };

const LEVELS = {
  critical: { color: "#d03b3b", icon: "!", word: "Urgent" },
  warning: { color: "#fab219", icon: "▲", word: "To do" },
} as const;

/** Bell in the top bar listing what still needs attention on the website. */
export default function Notifications({ notices }: { notices: Notice[] }) {
  const [open, setOpen] = useState(false);
  const urgent = notices.filter((n) => n.level === "critical").length;

  return (
    <div
      className="relative"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={`Notifications: ${notices.length}, ${urgent} urgent`}
        className="relative flex h-10 w-10 items-center justify-center text-midnight/75 hover:text-midnight"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden>
          <path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4l2-2Zm4 5h4" />
        </svg>
        {notices.length > 0 && (
          <span aria-hidden className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-kia-red px-1 text-[10px] font-bold text-white">
            {notices.length}
          </span>
        )}
      </button>

      {open && (
        // Focusable, so clicking or scrolling inside the list does not close it.
        <div tabIndex={-1} className="absolute right-0 top-full z-20 mt-2 w-96 max-w-[90vw] border border-midnight/15 bg-white shadow-lg">
          <p className="border-b border-midnight/10 px-4 py-3 text-sm font-bold">Notifications</p>
          {notices.length === 0 ? (
            <p className="px-4 py-6 text-sm text-ash">Nothing needs attention.</p>
          ) : (
            <ul className="max-h-[70vh] divide-y divide-midnight/10 overflow-y-auto">
              {notices.map((n) => {
                const level = n.level === "critical" ? LEVELS.critical : LEVELS.warning;
                return (
                  <li key={n.title} className="flex gap-3 px-4 py-3 text-sm">
                    <span aria-hidden className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold" style={{ boxShadow: `inset 0 0 0 2px ${level.color}` }}>
                      {level.icon}
                    </span>
                    <span>
                      <strong className="block">{n.title}</strong>
                      <span className="block text-xs text-midnight/70">{n.text}</span>
                      <span className="mt-1 block text-[11px] font-bold uppercase tracking-wider text-ash">{level.word}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
