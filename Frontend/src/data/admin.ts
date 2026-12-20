/* The admin panel's calls to the CMS backend (see Backend/). */

/** Fired when the session has ended, so the panel can show the sign-in screen. */
export const SIGNED_OUT = "kia-admin-signed-out";

export async function api<T = unknown>(path: string, method = "GET", body?: unknown): Promise<T> {
  const isForm = body instanceof FormData;
  const res = await fetch(`/api/admin${path}`, {
    method,
    headers: body && !isForm ? { "Content-Type": "application/json" } : undefined,
    body: isForm ? body : body ? JSON.stringify(body) : undefined,
  }).catch(() => null);

  const data = await res?.json().catch(() => null);
  if (res?.ok && data) return data as T;
  if (res?.status === 401 && !path.startsWith("/auth/")) window.dispatchEvent(new Event(SIGNED_OUT));
  throw new Error(data?.error ?? "The CMS server is not reachable. Please try again.");
}

/** Uploads a picture or video and returns its address. */
export async function uploadMedia(file: File) {
  const form = new FormData();
  form.append("file", file);
  return (await api<{ url: string }>("/media", "POST", form)).url;
}

export type Overview = {
  stats: { vehicles: number; trims: number; news: number; newTestDrives: number; newServices: number; newInquiries: number };
  engagement: {
    sample: boolean;
    weeks: string[];
    visitors: number[];
    kpis: { label: string; value: string; change: number; note: string }[];
    models: { label: string; value: number }[];
    journey: { label: string; value: number }[];
    sources: { label: string; value: number }[];
  };
  website: {
    categories: { label: string; value: number }[];
    news: { label: string; value: number }[];
    models: { slug: string; name: string; category: string; trims: number; colours360: number; brochure: boolean }[];
    attention: { level: string; title: string; text: string }[];
  };
};

export type Profile = { name: string; email: string };
