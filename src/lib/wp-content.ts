import fs from "fs";
import path from "path";

export interface WpEntry {
  title: string;
  excerpt: string;
  html: string;
  wordCount: number;
  sourceUrl?: string;
}

const WP_API_BASE = "https://kayanmedia.com/wp-json/wp/v2";
const SNAPSHOT_CACHE = new Map<string, Record<string, WpEntry>>();

function loadLocalSnapshot(
  endpoint: "posts" | "pages" | "portfolio"
): Record<string, WpEntry> {
  const cached = SNAPSHOT_CACHE.get(endpoint);
  if (cached) return cached;

  try {
    const filePath = path.join(process.cwd(), "src", "data", "wp-snapshot", `${endpoint}.json`);
    const raw = fs.readFileSync(filePath, "utf-8");
    const parsed = JSON.parse(raw) as Record<string, WpEntry>;
    SNAPSHOT_CACHE.set(endpoint, parsed);
    return parsed;
  } catch {
    return {};
  }
}

function stripShortcodes(input: string): string {
  return input
    // Strip ALL leftover WordPress / WPBakery / Porto / Divi shortcodes cleanly (including multiline attributes & encoded quotes)
    .replace(/\[\/?[a-zA-Z_][a-zA-Z0-9_-]*(?:\s+[^\]]*)?\]/gs, " ")
    .replace(/\[\/?[a-zA-Z_][a-zA-Z0-9_-]*\]/g, " ");
}

function stripHtmlTags(input: string): string {
  return stripShortcodes(
    input
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&#8211;|&ndash;/g, "–")
      .replace(/&#8212;|&mdash;/g, "—")
      .replace(/&#8217;|&rsquo;/g, "'")
      .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;|&#8243;|&quot;/g, '"')
      .replace(/&#8230;|&hellip;/g, "…")
  )
    .replace(/\s+/g, " ")
    .trim();
}

function sanitizeWpHtml(raw: string): string {
  let clean = stripShortcodes(
    raw
      // Drop executable scripts, styles, iframes pointing to junk, and WP comments
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/<!--[\s\S]*?-->/g, "")
      // Remove inline event handlers for safety
      .replace(/\son[a-z]+\s*=\s*"[^"]*"/gi, "")
      .replace(/\son[a-z]+\s*=\s*'[^']*'/gi, "")
  )
    // Ensure lazy-loaded data-src images promote cleanly if src is a blank svg placeholder
    .replace(/src=["']data:image\/svg\+xml[^"']*["']\s+data-lazy-src=["']([^"']+)["']/gi, 'src="$1"')
    .replace(/data-lazy-src=["']([^"']+)["']/gi, 'src="$1"');

  // Trim empty paragraphs left by stripped shortcodes
  clean = clean.replace(/<p>\s*(?:&nbsp;|\s)*<\/p>/gi, "");
  return clean.trim();
}

function getEndpoint(kind: string): "posts" | "pages" | "portfolio" | null {
  if (kind === "post") return "posts";
  if (kind === "portfolio-item") return "portfolio";
  if (kind === "preserved-page" || kind === "service" || kind === "about") return "pages";
  return null;
}

export async function fetchWpEntry(
  slugPath: string,
  pageKind: string
): Promise<WpEntry | null> {
  const endpoint = getEndpoint(pageKind);
  if (!endpoint) return null;

  // WP slug matches the final path segment (encoded lowercase or raw UTF-8)
  const lastSeg = slugPath.split("/").filter(Boolean).pop();
  if (!lastSeg) return null;

  // 1. Read FIRST from local self-contained snapshot (zero external dependency if old WP goes offline!)
  const localMap = loadLocalSnapshot(endpoint);
  const decodedKey = (() => {
    try {
      return decodeURIComponent(lastSeg).trim().toLowerCase();
    } catch {
      return lastSeg.trim().toLowerCase();
    }
  })();
  const localHit = localMap[decodedKey] || localMap[lastSeg.trim().toLowerCase()];
  if (localHit && localHit.html && localHit.wordCount >= 15) {
    return {
      title: localHit.title,
      excerpt: localHit.excerpt,
      html: localHit.html,
      wordCount: localHit.wordCount,
      sourceUrl: localHit.sourceUrl,
    };
  }

  // 2. Optional live WordPress fallback — disabled by default so the build is 100% self-contained
  //    and never depends on the old site being online.
  if (process.env.WP_LIVE_FALLBACK !== "1") return null;

  const encodedSlug = encodeURIComponent(lastSeg);
  const url = `${WP_API_BASE}/${endpoint}?slug=${encodedSlug}&_fields=title,excerpt,content,link`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 7000);
    const resp = await fetch(url, {
      signal: controller.signal,
      next: { revalidate: 3600 },
      headers: { "User-Agent": "KayanMediaNext/1.0" },
    });
    clearTimeout(timeout);

    if (!resp.ok) return null;
    const arr = await resp.json();
    if (!Array.isArray(arr) || arr.length === 0) return null;

    const item = arr[0];
    const html = sanitizeWpHtml(item?.content?.rendered || "");
    const title = stripHtmlTags(item?.title?.rendered || "");
    const excerpt = stripHtmlTags(item?.excerpt?.rendered || "");
    const plain = stripHtmlTags(html);
    const wordCount = plain ? plain.split(/\s+/).length : 0;

    if (!html || wordCount < 15) return null;

    return {
      title,
      excerpt,
      html,
      wordCount,
      sourceUrl: item?.link,
    };
  } catch {
    return null;
  }
}
