import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.0.200",
  ],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bxteymetizicjngbzujr.supabase.co",
      },
    ],
  },
};

export default nextConfig;