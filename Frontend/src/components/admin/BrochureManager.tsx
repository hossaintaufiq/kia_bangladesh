"use client";

import { api } from "@/data/admin";
import { Notice, PageTitle, Toast, useData, useToast } from "./ui";

type Row = { slug: string; name: string; file: { originalName: string; size: number } | null };

export default function BrochureManager() {
  const { data, error, reload } = useData<{ brochures: Row[] }>("/brochures");
  const { toast, run, flash } = useToast();

  const replace = async (slug: string, file: File) => {
    const form = new FormData();
    form.append("file", file);
    flash("Uploading…");
    if (await run(() => api(`/brochures/${slug}`, "PUT", form), "Brochure updated.")) await reload();
  };

  const remove = async (row: Row) => {
    if (!window.confirm(`Remove the Kia ${row.name} brochure?`)) return;
    if (await run(() => api(`/brochures/${row.slug}`, "DELETE"), "Brochure removed.")) await reload();
  };

  return (
    <div className="space-y-6">
      <PageTitle title="Brochures" intro="The PDF visitors receive for each model." />
      <Toast message={toast ?? error} />
      {!data ? (
        <Notice>Loading…</Notice>
      ) : (
        <ul className="divide-y divide-midnight/10 bg-white">
          {data.brochures.map((row) => (
            <li key={row.slug} className="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
              <div>
                <p className="font-bold">Kia {row.name}</p>
                <p className="text-xs text-ash">
                  {row.file ? `${row.file.originalName} · ${Math.ceil(row.file.size / 1024).toLocaleString("en-US")} KB` : "No brochure"}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <input
                  type="file"
                  accept="application/pdf"
                  aria-label={`Upload the Kia ${row.name} brochure`}
                  onChange={(e) => e.target.files?.[0] && replace(row.slug, e.target.files[0])}
                  className="text-xs"
                />
                {row.file && (
                  <>
                    <a href={`/api/admin/brochures/${row.slug}/file`} className="font-bold underline">
                      Download
                    </a>
                    <button type="button" onClick={() => remove(row)} className="font-bold text-kia-red underline">
                      Delete
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
