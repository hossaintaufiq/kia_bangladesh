"use client";

/* A list with add, edit and delete, used for news, slides, showrooms and packages. */
import { useState } from "react";
import { api } from "@/data/admin";
import Fields, { type FieldSpec, type Values } from "./Fields";
import Modal from "./Modal";
import { Notice, Toast, useData, useToast } from "./ui";

export type RecordConfig = {
  /** CMS address, for example "/news". */
  path: string;
  /** What one entry is called, for buttons and messages. */
  noun: string;
  fields: readonly FieldSpec[];
  blank: Values;
  title: (item: Values) => string;
  subtitle: (item: Values) => string;
  /** Field the page address of a new entry is filled from. */
  slugSource?: string;
};

const slugify = (value: unknown) => String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function RecordManager({ path, noun, fields, blank, title, subtitle, slugSource }: RecordConfig) {
  const { data, error, reload } = useData<{ items: Values[] }>(path);
  const { toast, run } = useToast();
  const [editing, setEditing] = useState<Values | null>(null);
  const items = data?.items ?? [];

  // For a new entry the address follows the title until it is typed by hand.
  const change = (next: Values) => {
    if (slugSource && !editing!.id && next.slug === editing!.slug && (!editing!.slug || editing!.slug === slugify(editing![slugSource]))) {
      next = { ...next, slug: slugify(next[slugSource]) };
    }
    setEditing(next);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const { id, ...values } = editing!;
    const ok = await run(() => api(id ? `${path}/${id}` : path, id ? "PATCH" : "POST", values), "Saved.");
    if (ok) {
      setEditing(null);
      await reload();
    }
  };

  const remove = async (item: Values) => {
    if (!window.confirm(`Delete "${title(item)}"? This cannot be undone.`)) return;
    if (await run(() => api(`${path}/${item.id}`, "DELETE"), "Deleted.")) await reload();
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button type="button" onClick={() => setEditing({ ...blank, sortOrder: items.length })} className="btn btn-sm btn-dark">
          + New {noun}
        </button>
      </div>

      {!editing && <Toast message={toast ?? error} />}

      {!data ? (
        <Notice>Loading…</Notice>
      ) : items.length === 0 ? (
        <Notice>Nothing here yet.</Notice>
      ) : (
        <ul className="divide-y divide-midnight/10 border border-midnight/15 bg-white">
          {items.map((item) => (
            <li key={String(item.id)} className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase text-kia-red">{subtitle(item)}</p>
                <p className="mt-1 font-bold">{title(item)}</p>
              </div>
              <div className="flex gap-4 text-sm">
                <button type="button" onClick={() => setEditing(structuredClone(item))} className="font-bold underline">
                  Edit
                </button>
                <button type="button" onClick={() => remove(item)} className="font-bold text-kia-red underline">
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {editing && (
        <Modal label={editing.id ? `Edit ${noun}` : `New ${noun}`} message={toast} onClose={() => setEditing(null)}>
          <form onSubmit={save} className="space-y-5 p-6 md:p-8">
            <h3 className="text-2xl font-bold">{editing.id ? title(editing) : `New ${noun}`}</h3>
            <Fields fields={fields} values={editing} onChange={change} />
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
