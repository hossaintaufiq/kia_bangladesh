import type { NextConfig } from "next";

// Where the CMS backend runs (see Backend/). The browser only ever talks to the
// website; these paths are passed on, so the sign-in cookie stays on one address.
const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:4000";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // CMS uploads pass through the website; keep this above MAX_UPLOAD_MB of the backend (Next stops at 10 MB).
    proxyClientMaxBodySize: "65mb",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      { source: "/api/admin/:path*", destination: `${BACKEND_URL}/api/admin/:path*` },
      { source: "/uploads/:path*", destination: `${BACKEND_URL}/uploads/:path*` },
      // The website's forms and visit counter.
      { source: "/api/leads/:form", destination: `${BACKEND_URL}/api/public/forms/:form` },
      { source: "/api/brochure", destination: `${BACKEND_URL}/api/public/forms/brochure` },
      { source: "/api/track", destination: `${BACKEND_URL}/api/public/track` },
    ];
  },
};

export default nextConfig;
