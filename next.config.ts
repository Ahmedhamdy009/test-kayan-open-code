import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  // Handle trailing-slash normalization inside middleware so redirect rules such as
  // /page/1 (without slash) return the intended 301 instead of Next's generic 308.
  skipTrailingSlashRedirect: true,
  outputFileTracingIncludes: {
    "/[...slug]": ["./src/data/wp-snapshot/**/*"],
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "kayanmedia.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
    ],
  },
  async headers() {
    // Prevent duplicate indexing of Vercel preview deployments while keeping kayanmedia.com indexable
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
