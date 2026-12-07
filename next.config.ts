import type { NextConfig } from "next";

/**
 * Static export: `next build` writes the whole site to ./out
 * (hosted as a Render Static Site — Publish Directory: out).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // /about → /about/index.html, works on any static host
  images: { unoptimized: true }, // no image server on static hosting; images are pre-compressed WebP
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
