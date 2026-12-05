import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `npm run build` writes plain HTML/CSS/JS to ./out,
  // which can be uploaded as-is (e.g. Netlify drag-and-drop).
  // Note: static export does not support Cache Components / Partial Prefetching yet,
  // nor a proxy, rewrites or the built-in image optimizer.
  output: "export",
  trailingSlash: true, // /fr → out/fr/index.html, works on any static host
  images: { unoptimized: true }, // images are already small, pre-compressed webp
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
