"use client";

import { adminFetch } from "@/data/admin";
import Modal from "./Modal";
import { useCallback, useEffect, useState } from "react";

type NewsRow = {
  id?: number;
  slug: string;
  title: string;
  dateLabel: string;
  category: "Bangladesh" | "Safety & Tech" | "Ownership Guides" | "Global";
  image: string;
  excerpt: string;
  body: string[];
  featured: boolean;
  status: "draft" | "published";
  sortOrder: number;
};

const EMPTY: NewsRow = {
  slug: "",
  title: "",
  dateLabel: new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }),
  category: "Bangladesh",
  image: "/vehicles/seltos/images/hero.webp",
  excerpt: "",
  body: [""],
  featured: false,
  status: "published",
  sortOrder: 0,
};

export default function NewsManager() {
  const [articles, setArticles] = useState<NewsRow[]>([]);
  const [editing, setEditing] = useState<NewsRow | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await adminFetch("/api/admin/news");
    if (res.ok) {
      const data = await res.json();
      setArticles(data.articles || []);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, [load]);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const saveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const method = editing.id ? "PATCH" : "POST";
    const res = await adminFetch("/api/admin/news", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });
    if (res.ok) {
      setEditing(null);
      await load();
      flash("Newsroom article saved & published.");
    } else {
      flash((await res.json()).error ?? "Unable to save article. Check all fields.");
    }
  };

  const deleteArticle = async (id: number) => {
    const res = await adminFetch(`/api/admin/news?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      await load();
      flash("Article deleted.");
    }
  };

  const uploadCover = async (file: File) => {
    if (!editing) return;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", "newsroom");
    const res = await adminFetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (res.ok && data.url) {
      setEditing({ ...editing, image: data.url });
      flash("Cover image uploaded.");
    } else {
      flash(data.error ?? "Upload failed");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-midnight">
            Newsroom &amp; Stories
          </h2>
          <p className="text-sm text-ash">
            Publish Kia Bangladesh announcements, local assembly updates, and
            ownership guides.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing(structuredClone(EMPTY))}
          className="btn btn-sm btn-dark"
        >
          + New article
        </button>
      </div>

      {toast && (
        <div className="border-l-4 border-kia-red bg-white px-4 py-2.5 text-sm font-bold text-midnight shadow-sm">
          {toast}
        </div>
      )}

      {editing && (
        <Modal label={editing.id ? "Edit article" : "New article"} message={toast} onClose={() => setEditing(null)}>
        <form onSubmit={saveArticle} className="space-y-4 p-6 md:p-8">
          <h3 className="text-2xl font-bold">{editing.id ? "Edit Article" : "New Article"}</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-xs font-bold uppercase text-ash">Title</label>
              <input
                required
                value={editing.title}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    title: e.target.value,
                    slug: editing.id
                      ? editing.slug
                      : e.target.value
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/(^-|-$)/g, ""),
                  })
                }
                className="mt-1 w-full border border-midnight/20 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-ash">Slug</label>
              <input
                required
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                className="mt-1 w-full border border-midnight/20 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-ash">
                Category
              </label>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    category: e.target.value as NewsRow["category"],
                  })
                }
                className="mt-1 w-full border border-midnight/20 bg-white px-3 py-2 text-sm"
              >
                <option value="Bangladesh">Bangladesh</option>
                <option value="Safety & Tech">Safety &amp; Tech</option>
                <option value="Ownership Guides">Ownership Guides</option>
                <option value="Global">Global</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-ash">
                Date Label &amp; Status
              </label>
              <div className="mt-1 flex gap-2">
                <input
                  required
                  value={editing.dateLabel}
                  onChange={(e) =>
                    setEditing({ ...editing, dateLabel: e.target.value })
                  }
                  className="w-full border border-midnight/20 px-3 py-2 text-sm"
                />
                <select
                  value={editing.status}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      status: e.target.value as "draft" | "published",
                    })
                  }
                  className="border border-midnight/20 bg-white px-3 py-2 text-sm"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-xs font-bold uppercase text-ash">
                Cover Image URL
              </label>
              <input
                required
                value={editing.image}
                onChange={(e) => setEditing({ ...editing, image: e.target.value })}
                className="mt-1 w-full border border-midnight/20 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-ash">
                Or Upload New Cover Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) uploadCover(f);
                }}
                className="mt-2 block w-full text-xs"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-ash">Excerpt</label>
            <textarea
              required
              rows={2}
              value={editing.excerpt}
              onChange={(e) =>
                setEditing({ ...editing, excerpt: e.target.value })
              }
              className="mt-1 w-full border border-midnight/20 p-3 text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-ash">
              Body Paragraphs (blank line between paragraphs)
            </label>
            <textarea
              required
              rows={6}
              value={editing.body.join("\n\n")}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  body: e.target.value
                    .split(/\n{2,}/)
                    .map((p) => p.trim())
                    .filter(Boolean),
                })
              }
              className="mt-1 w-full border border-midnight/20 p-3 text-sm"
            />
          </div>

          <div className="flex gap-3">
            <button type="submit" className="btn btn-sm btn-dark">
              Save article
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="btn btn-sm btn-outline"
            >
              Cancel
            </button>
          </div>
        </form>
        </Modal>
      )}

      <div className="divide-y divide-midnight/10 border border-midnight/15 bg-white">
        {articles.map((a) => (
          <div
            key={a.id}
            className="flex flex-wrap items-center justify-between gap-4 p-5"
          >
            <div>
              <p className="text-xs font-bold uppercase text-kia-red">
                {a.category} · {a.dateLabel} · {a.status}
              </p>
              <p className="mt-1 font-bold text-midnight">{a.title}</p>
            </div>
            <div className="flex gap-4 text-sm">
              <button
                type="button"
                onClick={() => setEditing(structuredClone(a))}
                className="font-bold text-midnight underline"
              >
                Edit
              </button>
              {a.id && (
                <button
                  type="button"
                  onClick={() => deleteArticle(a.id!)}
                  className="font-bold text-kia-red underline"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
