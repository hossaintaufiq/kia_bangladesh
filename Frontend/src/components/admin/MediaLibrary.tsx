"use client";

import Image from "next/image";
import { api, uploadMedia } from "@/data/admin";
import { Notice, PageTitle, Toast, useData, useToast } from "./ui";

type Asset = { id: number; url: string; originalName: string; mimeType: string };

export default function MediaLibrary() {
  const { data, error, reload } = useData<{ assets: Asset[] }>("/media");
  const { toast, run, flash } = useToast();

  const upload = async (file: File) => {
    flash("Uploading…");
    if (await run(() => uploadMedia(file), "Uploaded.")) await reload();
  };

  const remove = async (asset: Asset) => {
    if (!window.confirm(`Delete "${asset.originalName}"? Pages using it will show a missing picture.`)) return;
    if (await run(() => api(`/media/${asset.id}`, "DELETE"), "Deleted.")) await reload();
  };

  return (
    <div className="space-y-6">
      <PageTitle title="Media Library" intro="Pictures and videos uploaded to the CMS.">
        <label className="btn btn-sm btn-dark cursor-pointer">
          Upload
          <input
            type="file"
            accept="image/*,video/mp4,video/webm"
            className="sr-only"
            onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])}
          />
        </label>
      </PageTitle>
      <Toast message={toast ?? error} />

      {!data ? (
        <Notice>Loading…</Notice>
      ) : data.assets.length === 0 ? (
        <Notice>No uploads yet.</Notice>
      ) : (
        <ul className="grid gap-4 bg-white p-5 sm:grid-cols-3 xl:grid-cols-5">
          {data.assets.map((asset) => (
            <li key={asset.id} className="space-y-2 text-xs">
              <span className="relative block aspect-[3/2] w-full bg-stone">
                {asset.mimeType.startsWith("video/") ? (
                  <video src={asset.url} muted controls className="h-full w-full object-cover" />
                ) : (
                  <Image src={asset.url} alt="" fill sizes="20vw" unoptimized className="object-cover" />
                )}
              </span>
              <p className="truncate font-bold">{asset.originalName}</p>
              <p className="truncate text-ash">{asset.url}</p>
              <p className="flex gap-4">
                <button
                  type="button"
                  onClick={() => run(() => navigator.clipboard.writeText(asset.url), "Address copied.")}
                  className="font-bold underline"
                >
                  Copy address
                </button>
                <button type="button" onClick={() => remove(asset)} className="font-bold text-kia-red underline">
                  Delete
                </button>
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
