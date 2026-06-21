import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ['localhost:3000'],
};

export default nextConfig;