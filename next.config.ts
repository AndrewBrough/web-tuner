import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The tuner runs entirely in the browser, so ship plain static files.
  output: "export",
  // Let phones on the same Wi-Fi open `next dev` by the laptop's IP. Next
  // blocks its dev scripts for any other host, so the page never hydrates.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*", "*.local"],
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
