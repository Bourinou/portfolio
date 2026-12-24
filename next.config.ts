import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  trailingSlash: true,  // /page → /page/
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
