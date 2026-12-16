import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // this folder is the project root (a stray lockfile higher up must not be picked)
  turbopack: { root: process.cwd() },
  async redirects() {
    return [
      { source: '/features', destination: '/how-it-works', permanent: true },
      { source: '/your-day', destination: '/how-it-works', permanent: true },
      { source: '/faq', destination: '/help', permanent: true },
    ];
  },
};

export default nextConfig;
