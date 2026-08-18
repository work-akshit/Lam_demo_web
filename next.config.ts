import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export",
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ["192.168.1.125", "192.168.1.125:3000", "192.168.1.125:3001", "localhost:3000", "localhost:3001"],
};

export default nextConfig;
