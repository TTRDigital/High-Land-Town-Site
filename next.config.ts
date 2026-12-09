import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Cache Components / Partial Prefetching are not supported with static export.
  cacheComponents: false,
  partialPrefetching: false,
  // Inline the (small, Tailwind) stylesheet into every page so styling never depends on a second request
  // succeeding; a client that drops /_next/static/* still gets a styled page.
  experimental: { inlineCss: true },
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
