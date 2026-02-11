import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // ✅ Silence Turbopack warning
  turbopack: {},

  // (Optional) keep this ONLY if you still want it
  webpack(config) {
    return config;
  },
};

export default nextConfig;
