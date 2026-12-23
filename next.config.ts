import type { NextConfig } from "next";

const PORTFOLIO_DEMOS = [
  "grid-5-columns",
  "grid-6-columns",
  "grid-full-width",
  "grid-full-width-no-margins",
  "grid-no-margins",
  "grid-title-and-description",
  "masonry-full-width",
  "masonry-no-margins",
  "portfolio-ajax-on-modal",
  "portfolio-ajax-on-page",
  "portfolio-bottom-info-light-box",
  "portfolio-full",
  "portfolio-large",
  "portfolio-left-right-sidebars",
  "portfolio-left-sidebar",
  "portfolio-load-more",
  "portfolio-medium",
  "portfolio-pagination",
];

const BLOG_DEMOS = [
  "blog-timeline-full-width",
  "blog-timeline-sidebar-left",
  "blog-timeline-sidebar-right",
  "grid-no-margins",
  "grid-no-margins-full-width",
  "grid-sidebar-both",
  "grid-sidebar-left",
  "grid-sidebar-right",
  "large-image-full-width",
  "large-image-sidebar-both",
  "large-image-sidebar-left",
  "large-image-sidebar-right",
  "masonry-full-width",
  "masonry-no-margins",
  "masonry-no-margins-full-width",
  "masonry-sidebar-left",
  "masonry-sidebar-right",
  "medium-image-sidebar-left",
  "medium-image-sidebar-right",
  "wide-width-5-columns",
];

const nextConfig: NextConfig = {
  trailingSlash: true,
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
  async redirects() {
    return [
      {
        source: "/أعمالنا/",
        destination: "/سابقة-الاعمال/",
        statusCode: 301,
      },
      {
        source: "/التسويق-الالكتروني/",
        destination: "/التسويق-الالكتروني-2/",
        statusCode: 301,
      },
      {
        source: "/مواقع-تعريفية/",
        destination: "/تصميم-مواقع-أنترنت/",
        statusCode: 301,
      },
      {
        source: "/introducing-the-new-product/",
        destination: "/المقالات/",
        permanent: true,
      },
      {
        source: "/no0/",
        destination: "/",
        permanent: true,
      },
      ...PORTFOLIO_DEMOS.map((slug) => ({
        source: `/أعمالنا/${slug}/`,
        destination: "/سابقة-الاعمال/",
        permanent: true,
      })),
      ...BLOG_DEMOS.map((slug) => ({
        source: `/أفضل-شركات-تصميم-مواقع-انترنت/${slug}/`,
        destination: "/المقالات/",
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
