"use client";

import { useState } from "react";
import Image from "next/image";
import Modal from "./Modal";
import { adminFetch } from "@/data/admin";
import type { Item, Section } from "@/data/admin-sections";

/* Layout settings that are not content. */
const HIDDEN = new Set(["id", "className", "sizes", "delay", "variant", "external"]);
const FIELD = "mt-1 w-full border border-midnight/20 bg-white px-3 py-2 text-sm font-normal text-midnight";

const label = (key: string) => key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
const nameOf = (item: Item) => String(item.title ?? item.name ?? item.label ?? "Item");
const summaryOf = (item: Item) => String(item.text ?? item.summary ?? item.description ?? item.href ?? item.file ?? "");
/* Lists show one entry per line; links as "Label | address". */
const asText = (value: unknown) =>
  Array.isArray(value)
    ? value.map((v) => (typeof v === "string" ? v : `${v.label} | ${v.href}`)).join("\n")
    : String(value ?? "");

export default function ContentEditor({ section }: { section: Section }) {
  const [editing, setEditing] = useState<{ item: Item; isNew: boolean } | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const send = async (method: "POST" | "PATCH" | "DELETE") => {
    const res = await adminFetch(`/api/admin/${section.id}`, { method });
    setToast(res.ok ? "Saved." : (await res.json()).error);
    setTimeout(() => setToast(null), 3000);
  };

  const blank = (item: Item): Item => Object.fromEntries(Object.keys(item).map((k) => [k, ""]));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-light tracking-tight">{section.label}</h1>
        <p className="text-sm text-ash">{section.intro}</p>
      </div>

      {toast && !editing && (
        <p role="status" className="border-l-4 border-kia-red bg-white px-4 py-2.5 text-sm font-bold">
          {toast}
        </p>
      )}

      {section.collections.map((c) => (
        <section key={c.name} className="bg-white">
          <div className="flex items-center justify-between gap-4 border-b border-midnight/10 px-5 py-4">
            <h2 className="text-base font-bold">
              {c.name} <span className="font-normal text-ash">({c.items.length})</span>
            </h2>
            <button type="button" onClick={() => setEditing({ item: blank(c.items[0]), isNew: true })} className="btn btn-sm btn-outline">
              + Add
            </button>
          </div>
          <ul className={section.id === "media" ? "grid gap-4 p-5 sm:grid-cols-3 xl:grid-cols-5" : "divide-y divide-midnight/10"}>
            {c.items.map((item, i) => (
              <li key={`${nameOf(item)}-${i}`} className={section.id === "media" ? "space-y-2" : "flex items-center gap-4 px-5 py-3"}>
                {typeof item.image === "string" && (
                  <span className={`relative block shrink-0 bg-stone ${section.id === "media" ? "aspect-[3/2] w-full" : "h-14 w-20"}`}>
                    <Image src={item.image} alt="" fill sizes="(min-width: 1280px) 20vw, 160px" className="object-cover" />
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">{nameOf(item)}</span>
                  <span className="block truncate text-xs text-ash">{summaryOf(item)}</span>
                </span>
                <span className="flex gap-4 text-sm">
                  <button type="button" onClick={() => setEditing({ item, isNew: false })} className="font-bold underline">
                    Edit
                  </button>
                  <button type="button" onClick={() => send("DELETE")} className="font-bold text-kia-red underline">
                    Delete
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {editing && (
        <Modal label={editing.isNew ? "Add item" : "Edit item"} message={toast} onClose={() => setEditing(null)}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(editing.isNew ? "POST" : "PATCH");
            }}
            className="space-y-4 p-6 md:p-8"
          >
            <h3 className="text-2xl font-bold">{editing.isNew ? "Add Item" : nameOf(editing.item)}</h3>
            {Object.entries(editing.item)
              .filter(([k]) => !HIDDEN.has(k))
              .map(([k, v]) => {
                const value = asText(v);
                return (
                  <label key={k} className="block text-xs font-bold uppercase text-ash">
                    {label(k)}
                    {Array.isArray(v) || value.length > 70 ? (
                      <textarea name={k} defaultValue={value} rows={Array.isArray(v) ? Math.max(3, v.length) : 3} className={FIELD} />
                    ) : (
                      <input name={k} defaultValue={value} className={FIELD} />
                    )}
                  </label>
                );
              })}
            <div className="flex gap-3">
              <button type="submit" className="btn btn-sm btn-dark">
                Save
              </button>
              <button type="button" onClick={() => setEditing(null)} className="btn btn-sm btn-outline">
                Cancel
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
