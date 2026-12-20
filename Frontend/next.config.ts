import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Brochures are read from disk by the API route, so ship them with the server.
  outputFileTracingIncludes: { "/api/brochure": ["./brochures/**/*"] },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    localPatterns: [
      { pathname: "/**" },
      { pathname: "/api/uploads/**" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
