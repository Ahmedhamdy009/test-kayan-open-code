import type { MetadataRoute } from "next";
import seoRoutes from "@/data/kayan-seo-routes.json";
import { KAYAN_BRAND } from "@/data/kayan-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = KAYAN_BRAND.domain;
  const now = new Date();

  const newPages = [
    "أنظمة-erp-و-crm",
    "استضافة-مواقع-ودعم-فني",
    "الأسئلة-الشائعة",
    "طلب-عرض-سعر",
    "سياسة-الخصوصية",
  ];

  const REDIRECTED_DUPLICATE_PAGES = new Set([
    "عن-كيان-ميديا",
    "about-us",
    "our-services-2",
    "فريق-العمل",
    "أعمالنا",
    "التسويق-الالكتروني",
    "مواقع-تعريفية",
  ]);

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...newPages.map((p) => ({
      url: `${base}/${encodeURIComponent(p)}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...seoRoutes.pages
      .filter((p) => !REDIRECTED_DUPLICATE_PAGES.has(p.path))
      .map((p) => ({
        url: `${base}/${p.path.split("/").map(encodeURIComponent).join("/")}/`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.85,
      })),
    ...seoRoutes.portfolio.map((p) => ({
      url: `${base}/${p.path.split("/").map(encodeURIComponent).join("/")}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...seoRoutes.posts
      .filter((p) => !REDIRECTED_DUPLICATE_PAGES.has(p.path))
      .map((p) => ({
      url: `${base}/${p.path.split("/").map(encodeURIComponent).join("/")}/`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
  ];

  const seen = new Set<string>();
  return entries.filter((item) => {
    if (seen.has(item.url)) return false;
    seen.add(item.url);
    return true;
  });
}
