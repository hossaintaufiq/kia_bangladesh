"use client";

/* The page lists (tiles, stories, menus, SEO and so on) of one admin section. */
import { useState } from "react";
import Image from "next/image";
import { api } from "@/data/admin";
import Fields, { type FieldSpec, type Values } from "./Fields";
import Modal from "./Modal";
import { Notice, PageTitle, Toast, useData, useToast } from "./ui";

type Item = { id: number; data: Values };
type Collection = {
  key: string;
  section: string;
  sectionLabel: string;
  intro: string;
  name: string;
  fixed: boolean;
  fields: string[];
  items: Item[];
};
type Link = { label: string; href: string; external?: boolean };

/* Set by the design, not by the editor. */
const HIDDEN = new Set(["id", "key", "className", "sizes", "variant", "delay", "external"]);
const LINES = new Set(["paragraphs", "highlights"]);
const LONG = new Set(["text", "summary", "description"]);

const labelOf = (name: string) => name.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
const nameOf = (data: Values) => String(data.title || data.label || "Item");
const summaryOf = (data: Values) => String(data.text ?? data.summary ?? data.description ?? data.href ?? "");

const fieldFor = (name: string): FieldSpec => ({
  name,
  label: name === "links" ? "Links, written as Label | address" : labelOf(name),
  type: name === "image" ? "media" : LINES.has(name) || name === "links" ? "lines" : LONG.has(name) ? "textarea" : "text",
  wide: LONG.has(name) || LINES.has(name) || name === "links" || name === "image",
});

/* Footer links are typed one per line. */
const toForm = (data: Values): Values =>
  Array.isArray(data.links) ? { ...data, links: (data.links as Link[]).map((l) => `${l.label} | ${l.href}`) } : data;
const fromForm = (values: Values): Values =>
  Array.isArray(values.links)
    ? {
        ...values,
        links: (values.links as string[])
          .filter((line) => line.trim())
          .map((line) => {
            const [label = "", href = ""] = line.split("|").map((part) => part.trim());
            return { label, href };
          }),
      }
    : values;

export default function ContentEditor({ section }: { section: string }) {
  const { data, error, reload } = useData<{ collections: Collection[] }>("/collections");
  const { toast, run } = useToast();
  const [editing, setEditing] = useState<{ list: Collection; id?: number; values: Values } | null>(null);
  const lists = data?.collections.filter((c) => c.section === section) ?? [];

  if (!data) return error ? <Toast message={error} /> : <Notice>Loading…</Notice>;

  const change = async (action: () => Promise<unknown>, message: string) => {
    const ok = await run(action, message);
    if (ok) await reload();
    return ok;
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const { list, id, values } = editing!;
    const path = `/collections/${list.key}`;
    if (await change(() => api(id ? `${path}/${id}` : path, id ? "PATCH" : "POST", fromForm(values)), "Saved.")) setEditing(null);
  };

  const move = (list: Collection, index: number, by: number) => {
    const ids = list.items.map((i) => i.id);
    [ids[index], ids[index + by]] = [ids[index + by]!, ids[index]!];
    change(() => api(`/collections/${list.key}/order`, "PUT", { ids }), "Order saved.");
  };

  const add = (list: Collection) =>
    setEditing({
      list,
      // Only what the form shows; the server fills in the rest.
      values: Object.fromEntries(list.fields.filter((f) => !HIDDEN.has(f)).map((f) => [f, f === "links" || LINES.has(f) ? [] : ""])),
    });

  return (
    <div className="space-y-6">
      <PageTitle title={lists[0]?.sectionLabel ?? ""} intro={lists[0]?.intro ?? ""} />
      {!editing && <Toast message={toast} />}

      {lists.map((list) => (
        <section key={list.key} className="bg-white">
          <div className="flex items-center justify-between gap-4 border-b border-midnight/10 px-5 py-4">
            <h2 className="text-base font-bold">
              {list.name} <span className="font-normal text-ash">({list.items.length})</span>
            </h2>
            {!list.fixed && (
              <button type="button" onClick={() => add(list)} className="btn btn-sm btn-outline">
                + Add
              </button>
            )}
          </div>
          <ul className="divide-y divide-midnight/10">
            {list.items.map((item, i) => (
              <li key={item.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3">
                {typeof item.data.image === "string" && (
                  <span className="relative block h-14 w-20 shrink-0 bg-stone">
                    <Image src={item.data.image} alt="" fill sizes="160px" unoptimized className="object-cover" />
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">{nameOf(item.data)}</span>
                  <span className="block truncate text-xs text-ash">{summaryOf(item.data)}</span>
                </span>
                <span className="flex w-full items-center justify-end gap-3 text-sm sm:w-auto">
                  <button type="button" aria-label="Move up" disabled={i === 0} onClick={() => move(list, i, -1)} className="disabled:opacity-25">
                    ↑
                  </button>
                  <button
                    type="button"
                    aria-label="Move down"
                    disabled={i === list.items.length - 1}
                    onClick={() => move(list, i, 1)}
                    className="disabled:opacity-25"
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing({ list, id: item.id, values: toForm(item.data) })}
                    className="font-bold underline"
                  >
                    Edit
                  </button>
                  {!list.fixed && (
                    <button
                      type="button"
                      onClick={() =>
                        window.confirm(`Delete "${nameOf(item.data)}"?`) &&
                        change(() => api(`/collections/${list.key}/${item.id}`, "DELETE"), "Deleted.")
                      }
                      className="font-bold text-kia-red underline"
                    >
                      Delete
                    </button>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {editing && (
        <Modal label={editing.id ? "Edit item" : "Add item"} message={toast} onClose={() => setEditing(null)}>
          <form onSubmit={save} className="space-y-5 p-6 md:p-8">
            <h3 className="text-2xl font-bold">{editing.id ? nameOf(editing.values) : "Add item"}</h3>
            <Fields
              fields={editing.list.fields.filter((f) => !HIDDEN.has(f)).map(fieldFor)}
              values={editing.values}
              onChange={(values) => setEditing({ ...editing, values })}
            />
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
