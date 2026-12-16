import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The tuner runs entirely in the browser, so ship plain static files.
  output: "export",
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
