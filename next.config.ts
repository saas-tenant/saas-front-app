import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: [
    "ramand.saas.local:3000",
    "elegant.saas.local:3000",
    "ramand.saas.local",
    "elegant.saas.local",
  ],

  async rewrites() {
    return [
      {
        source: "/api/:path((?!auth).*)",
        destination: "http://api.local:4000/api/:path*",
        // Pass original host to the backend
        // has: [
        //   {
        //     type: "header",
        //     key: "host",
        //     value: "(?<host>.*)",
        //   },
        // ],
      },
      {
        source: "/go/:path((?!go).*)",
        destination: "/api/go/:path*",
      },
    ];
  },
};

export default nextConfig;
