import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: [
    "ramand.local:3000",
    "elegant.local:3000",
    "ramand.local",
    "elegant.local",
  ],

  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:4000/api/:path*",
        // Pass original host to the backend
        has: [
          {
            type: "header",
            key: "host",
            value: "(?<host>.*)",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
