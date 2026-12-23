import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PORTFOLIO_DEMOS = new Set([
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
]);

const BLOG_DEMOS = new Set([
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
]);

function safeDecode(input: string): string {
  try {
    return decodeURIComponent(input);
  } catch {
    return input;
  }
}

export function middleware(req: NextRequest) {
  const rawPath = req.nextUrl.pathname;
  const decoded = safeDecode(rawPath).replace(/\/+/g, "/").replace(/\/$/, "");
  const segments = decoded.split("/").filter(Boolean);

  if (segments.length === 1) {
    if (segments[0] === "عن-كيان-ميديا" || segments[0] === "about-us") {
      const target = req.nextUrl.clone();
      target.pathname = "/تصميم-مواقع-انترنت/";
      return NextResponse.redirect(target, 301);
    }
    if (segments[0] === "our-services-2") {
      const target = req.nextUrl.clone();
      target.pathname = "/خدماتنا/";
      return NextResponse.redirect(target, 301);
    }
    if (segments[0] === "introducing-the-new-product") {
      const target = req.nextUrl.clone();
      target.pathname = "/المقالات/";
      return NextResponse.redirect(target, 301);
    }
    if (segments[0] === "no0") {
      const target = req.nextUrl.clone();
      target.pathname = "/";
      return NextResponse.redirect(target, 301);
    }
    if (segments[0] === "أعمالنا") {
      const target = req.nextUrl.clone();
      target.pathname = "/سابقة-الاعمال/";
      return NextResponse.redirect(target, 301);
    }
    if (segments[0] === "التسويق-الالكتروني") {
      const target = req.nextUrl.clone();
      target.pathname = "/التسويق-الالكتروني-2/";
      return NextResponse.redirect(target, 301);
    }
    if (segments[0] === "مواقع-تعريفية") {
      const target = req.nextUrl.clone();
      target.pathname = "/تصميم-مواقع-أنترنت/";
      return NextResponse.redirect(target, 301);
    }
  }

  if (segments.length === 2) {
    const [parent, child] = segments;
    if (parent === "أعمالنا" && PORTFOLIO_DEMOS.has(child)) {
      const target = req.nextUrl.clone();
      target.pathname = "/سابقة-الاعمال/";
      return NextResponse.redirect(target, 301);
    }
    if (parent === "أفضل-شركات-تصميم-مواقع-انترنت" && BLOG_DEMOS.has(child)) {
      const target = req.nextUrl.clone();
      target.pathname = "/المقالات/";
      return NextResponse.redirect(target, 301);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/|robots.txt|sitemap.xml).*)"],
};
