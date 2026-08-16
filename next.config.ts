import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 85],
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
