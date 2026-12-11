import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["*.freebuff.site", "*.agent37.app"],
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**.githubusercontent.com" }],
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@": root,
    };
    return config;
  },
  turbopack: {
    resolveAlias: {
      "@/*": "./*",
    },
  },
};

export default nextConfig;
