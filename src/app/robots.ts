import type { MetadataRoute } from "next";
import { KAYAN_BRAND } from "@/data/kayan-data";
import { isPreviewSite } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  // Preview/test deployments must never be indexed (they are not the official domain).
  if (isPreviewSite()) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/?porto_builder=*"],
    },
    sitemap: `${KAYAN_BRAND.domain}/sitemap.xml`,
  };
}
