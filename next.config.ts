import type { NextConfig } from "next";

// The deploy workflow sets BASE_PATH, so the site also works on a github.io
// sub-address. It is empty on the real domain.
const basePath = (process.env.BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  // Lets phones on the network open the dev server. Ignored by `next build`.
  allowedDevOrigins: ["**.*"],
  // Fully static: `next build` writes plain HTML/CSS/JS to ./out
  output: "export",
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
