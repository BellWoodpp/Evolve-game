import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

if (process.env.NODE_ENV === "development") {
  initOpenNextCloudflareForDev();
}

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/photo/:path*",
        destination: "https://r2.evolvegame.org/photo/:path*",
        permanent: false,
      },
      {
        source: "/voice/:path*",
        destination: "https://r2.evolvegame.org/voice/:path*",
        permanent: false,
      },
      {
        source: "/evolve/photo/:path*",
        destination: "https://r2.evolvegame.org/photo/:path*",
        permanent: false,
      },
      {
        source: "/evolve/voice/:path*",
        destination: "https://r2.evolvegame.org/voice/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
