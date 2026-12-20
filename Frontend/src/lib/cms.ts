/* Server only: reads the published content from the CMS backend. */
import { cacheLife } from "next/cache";
import { fromCms, staticContent, type CmsSite, type SiteContent } from "./site-content";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:4000";

// The last content read from the CMS by this server process.
let lastGood: SiteContent | null = null;

/*
 * The server reads again after 30 seconds, so a change in the CMS shows within
 * about half a minute. `stale` is 5 minutes because Next leaves anything shorter
 * out of the instantly loaded page shell.
 * If the CMS cannot be reached the last good copy is shown, or the built-in
 * content when there is none yet. The error is handled here because one thrown
 * out of a cached function stops the build.
 */
export async function getSite(): Promise<SiteContent> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 30, expire: 86400 });
  try {
    const res = await fetch(`${BACKEND_URL}/api/public/site`, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) throw new Error(`CMS answered ${res.status}`);
    lastGood = fromCms((await res.json()) as CmsSite);
    return lastGood;
  } catch (err) {
    console.warn("CMS not reachable:", (err as Error).message);
    return lastGood ?? staticContent;
  }
}

/** Browser title and search description of one page. */
export async function pageSeo(page: keyof SiteContent["seo"]) {
  const { title, description } = (await getSite()).seo[page];
  return { title, description };
}
