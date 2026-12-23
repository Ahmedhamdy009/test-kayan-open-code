import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import redirectsData from "./data/redirects.json";

type RedirectRule = {
  source: string;
  destination: string;
  statusCode: number;
};

// Single source of truth for all 301 redirects. Kept in middleware (instead of
// next.config redirects) because Next.js config redirect matching compares the
// raw percent-encoded path and therefore misses Arabic (non-ASCII) sources.
const REDIRECTS = redirectsData as RedirectRule[];
const REDIRECT_MAP = new Map(REDIRECTS.map((rule) => [rule.source, rule]));

function safeDecode(input: string): string {
  try {
    return decodeURIComponent(input);
  } catch {
    return input;
  }
}

export function middleware(req: NextRequest) {
  const rawPath = req.nextUrl.pathname;
  const decoded = safeDecode(rawPath).replace(/\/+/g, "/");
  const normalized = decoded.endsWith("/") ? decoded : `${decoded}/`;
  const rule = REDIRECT_MAP.get(normalized);

  if (rule) {
    const target = req.nextUrl.clone();
    target.pathname = rule.destination;
    return NextResponse.redirect(target, rule.statusCode);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/|robots.txt|sitemap.xml).*)"],
};
