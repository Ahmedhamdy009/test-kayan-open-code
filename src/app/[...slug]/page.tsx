import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InternalPageView from "@/components/InternalPageView";
import { KAYAN_SERVICES, KAYAN_BRAND, ServiceItem } from "@/data/kayan-data";
import { fetchWpEntry } from "@/lib/wp-content";
import seoRoutes from "@/data/kayan-seo-routes.json";

type PageKind =
  | "service"
  | "about"
  | "services-hub"
  | "portfolio-hub"
  | "portfolio-item"
  | "blog-hub"
  | "contact"
  | "faq"
  | "quote"
  | "post"
  | "privacy"
  | "offers"
  | "intro-sites"
  | "web-design-egypt"
  | "preserved-page";

// Explicit H1 overrides where the archived WordPress page title is shorter than the approved service H1.
const H1_TITLE_OVERRIDES: Record<string, string> = {
  "التسويق-الالكتروني-2": "خدمات التسويق الإلكتروني وإدارة الحملات",
};

// Pages removed from the build until real company content is supplied (fake demo team page)
const REMOVED_PAGES = new Set(["فريق-العمل"]);

interface RouteMeta {
  title: string;
  pageKind: PageKind;
  matchedService?: ServiceItem;
  blogPage?: number;
}

const BLOG_PAGE_SIZE = 12;
const BLOG_TOTAL_PAGES = Math.max(
  1,
  Math.ceil(
    seoRoutes.posts.filter((p) => p.path !== "التسويق-الالكتروني").length / BLOG_PAGE_SIZE
  )
);

function safeDecode(seg: string): string {
  try {
    return decodeURIComponent(seg);
  } catch {
    return seg;
  }
}

function normalizePath(segments: string[]): string {
  return segments
    .map((s) => safeDecode(s).trim())
    .filter(Boolean)
    .join("/")
    .replace(/\/+/g, "/");
}

// Map exact preserved & new Arabic slugs
const CORE_ROUTE_MAP: Record<string, RouteMeta> = {
  "تصميم-مواقع-انترنت": {
    title: "من نحن",
    pageKind: "about",
  },
  "عن-كيان-ميديا": {
    title: "عن كيان ميديا",
    pageKind: "about",
  },
  "about-us": {
    title: "من نحن — Kayan Media",
    pageKind: "about",
  },
  "خدماتنا": {
    title: "خدمات كيان ميديا المتكاملة",
    pageKind: "services-hub",
  },
  "our-services-2": {
    title: "خدماتنا — Kayan Media",
    pageKind: "services-hub",
  },
  "تصميم-مواقع-أنترنت": {
    title: "تصميم وتطوير المواقع الإلكترونية",
    pageKind: "service",
    matchedService: KAYAN_SERVICES.find((s) => s.id === "web-design"),
  },
  "المتاجر-الالكترونيه": {
    title: "تصميم وتطوير المتاجر الإلكترونية",
    pageKind: "service",
    matchedService: KAYAN_SERVICES.find((s) => s.id === "ecommerce"),
  },
  "تحسين-محركات-البحث-seo": {
    title: "تحسين محركات البحث (SEO)",
    pageKind: "service",
    matchedService: KAYAN_SERVICES.find((s) => s.id === "seo"),
  },
  "تهيئه-المواقع-لمحركات-البحث": {
    title: "تهيئة المواقع لمحركات البحث",
    pageKind: "service",
    matchedService: KAYAN_SERVICES.find((s) => s.id === "seo"),
  },
  "برمجة-التطبيقات": {
    title: "برمجة وتطوير تطبيقات الموبايل",
    pageKind: "service",
    matchedService: KAYAN_SERVICES.find((s) => s.id === "mobile-apps"),
  },
  "برمجه-المواقع-والتطبيقات": {
    title: "برمجة المواقع والتطبيقات",
    pageKind: "service",
    matchedService: KAYAN_SERVICES.find((s) => s.id === "mobile-apps"),
  },
  "التسويق-الالكتروني-2": {
    title: "خدمات التسويق الإلكتروني وإدارة الحملات",
    pageKind: "service",
    matchedService: KAYAN_SERVICES.find((s) => s.id === "marketing"),
  },
  "التسويق-الالكتروني": {
    title: "التسويق الإلكتروني",
    pageKind: "service",
    matchedService: KAYAN_SERVICES.find((s) => s.id === "marketing"),
  },
  "تصميم-الهويات-التجارية": {
    title: "تصميم الهويات التجارية والشعارات",
    pageKind: "service",
    matchedService: KAYAN_SERVICES.find((s) => s.id === "branding"),
  },
  "أنظمة-erp-و-crm": {
    title: "أنظمة ERP و CRM مخصصة لإدارة أعمالك",
    pageKind: "service",
    matchedService: KAYAN_SERVICES.find((s) => s.id === "erp-crm"),
  },
  "استضافة-مواقع-ودعم-فني": {
    title: "استضافة المواقع السريعة والدعم الفني",
    pageKind: "service",
    matchedService: KAYAN_SERVICES.find((s) => s.id === "hosting-support"),
  },
  "سابقة-الاعمال": {
    title: "سابقة أعمالنا",
    pageKind: "portfolio-hub",
  },
  "أعمالنا": {
    title: "أعمالنا ومشاريعنا",
    pageKind: "portfolio-hub",
  },
  "أفضل-شركات-تصميم-مواقع-انترنت": {
    title: "أفضل شركات تصميم مواقع انترنت",
    pageKind: "blog-hub",
  },
  "المقالات": {
    title: "المقالات والأخبار",
    pageKind: "blog-hub",
  },
  "أتصل-بنا": {
    title: "تواصل مع كيان ميديا",
    pageKind: "contact",
  },
  "الأسئلة-الشائعة": {
    title: "الأسئلة الشائعة",
    pageKind: "faq",
  },
  "طلب-عرض-سعر": {
    title: "اطلب عرض سعر مخصص لمشروعك",
    pageKind: "quote",
  },
  "مواقع-تعريفية": {
    title: "تصميم مواقع تعريفية",
    pageKind: "intro-sites",
  },
  "web-design-company-in-egypt": {
    title: "شركة تصميم مواقع في مصر",
    pageKind: "web-design-egypt",
  },
  "سياسة-الخصوصية": {
    title: "سياسة الخصوصية",
    pageKind: "privacy",
  },
  "عروض-تصميم-مواقع-الانترنت": {
    title: "عروض كيان ميديا",
    pageKind: "offers",
  },
};

function resolveRoute(slugPath: string): RouteMeta | null {
  if (REMOVED_PAGES.has(slugPath)) return null;

  const blogPageMatch = slugPath.match(/^أفضل-شركات-تصميم-مواقع-انترنت\/page\/(\d+)$/);
  if (blogPageMatch) {
    const page = Number(blogPageMatch[1]);
    if (!Number.isInteger(page) || page < 2 || page > BLOG_TOTAL_PAGES) return null;
    return {
      title: `أفضل شركات تصميم مواقع انترنت — صفحة ${page}`,
      pageKind: "blog-hub",
      blogPage: page,
    };
  }

  if (CORE_ROUTE_MAP[slugPath]) return CORE_ROUTE_MAP[slugPath];

  const foundPage = seoRoutes.pages.find((p) => p.path === slugPath);
  if (foundPage) {
    return {
      title: foundPage.title,
      pageKind: "preserved-page",
    };
  }

  const foundPortfolio = seoRoutes.portfolio.find((p) => p.path === slugPath);
  if (foundPortfolio) {
    return {
      title: foundPortfolio.title,
      pageKind: "portfolio-item",
    };
  }

  const foundPost = seoRoutes.posts.find((p) => p.path === slugPath);
  if (foundPost) {
    return {
      title: foundPost.title,
      pageKind: "post",
    };
  }

  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const slugPath = normalizePath(slug);
  const route = resolveRoute(slugPath);

  if (!route) {
    return { title: "الصفحة غير موجودة" };
  }

  const customDesc =
    route.pageKind === "about"
      ? "تعرّف على كيان ميديا للحلول الرقمية وتصميم المواقع والتطبيقات والسيو منذ 2008. أهدافنا، رسالتنا، شركاء النجاح، آراء العملاء، وفروع القاهرة."
      : route.pageKind === "services-hub"
      ? "استعرض خدمات كيان ميديا الثماني: تصميم المواقع، المتاجر الإلكترونية، السيو، تطبيقات الموبايل، التسويق، الهويات، أنظمة ERP وCRM، والاستضافة والدعم."
      : route.pageKind === "privacy"
      ? "سياسة الخصوصية في كيان ميديا: تعرّف على البيانات التي نجمعها وكيفية استخدامها وحمايتها وحقوقك في تعديلها أو حذفها."
      : route.pageKind === "offers"
      ? "عروض كيان ميديا الحقيقية: تصميم مواقع، متاجر إلكترونية، سيو، هويات بصرية، تطبيقات موبايل، أنظمة ERP/CRM، واستضافة ودعم فني — بمواصفات موثقة وبدون أسعار أو خصومات غير معتمدة."
      : route.pageKind === "intro-sites"
      ? "تصميم مواقع تعريفية احترافية للشركات والمؤسسات في مصر والسعودية: تصميم متجاوب وسريع، لوحة تحكم مرنة، تهيئة لمحركات البحث، ودعم فني بعد التسليم — كيان ميديا منذ 2008."
      : route.pageKind === "blog-hub" && route.blogPage
      ? `صفحة ${route.blogPage} من ${BLOG_TOTAL_PAGES} من مقالات كيان ميديا في تصميم المواقع والسيو والتسويق الإلكتروني — أحدث المقالات مرتبة من الأحدث إلى الأقدم.`
      : slugPath === "web-design-company-in-egypt"
      ? "شركة كيان ميديا لتصميم المواقع في مصر والسعودية منذ 2008: نصمم ونبرمج مواقع سريعة ومتجاوبة ومهيأة لمحركات البحث تناسب نشاطك، مع عرض سعر مخصص لمشروعك."
      : route.matchedService?.shortDesc ||
        `${route.title} — كيان ميديا لتصميم المواقع وتحسين محركات البحث في مصر والسعودية منذ 2008.`;

  const canonicalUrl = `${KAYAN_BRAND.domain}/${slugPath.split("/").map(encodeURIComponent).join("/")}/`;
  const fullTitle = `${route.title} | كيان ميديا`;

  return {
    title: route.title,
    description: customDesc,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "ar_EG",
      siteName: KAYAN_BRAND.name,
      title: fullTitle,
      description: customDesc,
      url: canonicalUrl,
      images: [
        {
          url: "/og/kayan-share.jpg",
          width: 1200,
          height: 630,
          alt: route.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: customDesc,
      images: ["/og/kayan-share.jpg"],
    },
  };
}

export default async function DynamicSlugPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const slugPath = normalizePath(slug);
  const route = resolveRoute(slugPath);

  if (!route) {
    notFound();
  }

  const wpEntry = await fetchWpEntry(slugPath, route.pageKind);

  return (
    <InternalPageView
      slugPath={slugPath}
      pageKind={route.pageKind}
      title={H1_TITLE_OVERRIDES[slugPath] || wpEntry?.title || route.title}
      matchedService={route.matchedService}
      wpHtml={wpEntry?.html}
      wpExcerpt={wpEntry?.excerpt}
      wpWordCount={wpEntry?.wordCount}
      blogPage={route.blogPage}
    />
  );
}
