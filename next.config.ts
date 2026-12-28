import type { NextConfig } from "next";

/**
 * Vercel-native Next.js configuration.
 * GitHub Pages static-export restrictions (`output: 'export'` / `basePath`)
 * are intentionally omitted so SSR, Route Handlers, and `next/image` optimization
 * operate natively on Vercel.
 */
const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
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
