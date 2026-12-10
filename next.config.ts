import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // this folder is the project root (a stray lockfile higher up must not be picked)
  turbopack: { root: process.cwd() },
};

export default nextConfig;
