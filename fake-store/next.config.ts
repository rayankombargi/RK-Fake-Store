import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactStrictMode: false,
  turbopack: {
    rules: {

    },
  },
};

export default nextConfig;
