"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Calendar, Search } from "lucide-react";
import seoRoutes from "@/data/kayan-seo-routes.json";
import blogCardsData from "@/data/blog-cards.json";

interface BlogCard {
  path: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
}

const CARDS = blogCardsData as Record<string, BlogCard>;

function formatArabicDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(d.getTime())) return iso;
  try {
    return new Intl.DateTimeFormat("ar-EG", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(d);
  } catch {
    return iso;
  }
}

export const BLOG_BASE_PATH = "/أفضل-شركات-تصميم-مواقع-انترنت";
export const BLOG_PAGE_SIZE = 12;

// "التسويق-الالكتروني" is an old duplicate post that 301-redirects to the marketing service page.
const REDIRECTED_DUPLICATE_POSTS = new Set(["التسويق-الالكتروني"]);

const ALL_POSTS: BlogCard[] = seoRoutes.posts
  .filter((p) => !REDIRECTED_DUPLICATE_POSTS.has(p.path))
  .map((p) => CARDS[p.path] || { path: p.path, title: p.title, date: "", excerpt: "", image: "" })
  .sort((a, b) => (b.date || "").localeCompare(a.date || ""));

export const BLOG_TOTAL_PAGES = Math.max(1, Math.ceil(ALL_POSTS.length / BLOG_PAGE_SIZE));

function pageHref(pageNumber: number): string {
  return pageNumber <= 1
    ? `${BLOG_BASE_PATH}/`
    : `${BLOG_BASE_PATH}/page/${pageNumber}/`;
}

export default function BlogHubView({ page = 1 }: { page?: number }) {
  const [query, setQuery] = useState("");
  const normalizedPage = Math.min(Math.max(1, page), BLOG_TOTAL_PAGES);
  const isSearching = query.trim().length > 0;

  const pagePosts = useMemo(
    () =>
      ALL_POSTS.slice(
        (normalizedPage - 1) * BLOG_PAGE_SIZE,
        normalizedPage * BLOG_PAGE_SIZE
      ),
    [normalizedPage]
  );

  const posts = useMemo(() => {
    if (!isSearching) return pagePosts;
    const q = query.trim().toLowerCase();
    return ALL_POSTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.path.toLowerCase().includes(q)
    );
  }, [query, isSearching, pagePosts]);

  const showPagination = !isSearching && BLOG_TOTAL_PAGES > 1;

  return (
    <section className="py-16 sm:py-24 bg-[#f5f5f7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div>
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              المكتبة المعرفية
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#070708] flex items-center gap-2.5">
              <BookOpen className="w-6 h-6 text-[#e11d35]" />
              جميع المقالات المؤرشفة ({ALL_POSTS.length})
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 mt-2">
              مرتبة من الأحدث إلى الأقدم — صفحة {normalizedPage} من {BLOG_TOTAL_PAGES}
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-zinc-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث في المقالات..."
              aria-label="ابحث في المقالات"
              className="w-full pr-10 pl-4 py-3 rounded-xl bg-white border border-zinc-300 focus:border-[#e11d35] focus:outline-none text-sm"
            />
          </div>
        </div>

        {/* Page 1 intro: merged unique intro from the old "أفضل 5 شركات" page (now 301-redirected here) */}
        {normalizedPage === 1 && !isSearching && (
          <div className="rounded-2xl bg-white border border-zinc-200 p-5 sm:p-6 mb-8">
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              إذا كنت تبحث عن <strong className="text-[#070708]">أفضل شركات تصميم مواقع انترنت في مصر</strong>،
              فاختيار الشريك المناسب يوفّر عليك وقتاً وتكلفة كبيرة.{" "}
              <strong className="text-[#070708]">كيان ميديا</strong> شركة مصرية سعودية متخصصة في
              تصميم مواقع الإنترنت منذ أكثر من 15 عاماً، نتعامل مع كل عميل كشريك نجاح ونربط نجاح
              العميل بنجاح الشركة. لا نصمم المواقع بطريقة تقليدية، بل نعتمد على أفكار مبتكرة وحلول
              غير تقليدية تجعل موقعك متميزاً عن المنافسين، من خلال فريق عمل احترافي يتابع مشروعك من
              الفكرة حتى الإطلاق والدعم الفني بعد التسليم.
            </p>
          </div>
        )}

        {posts.length === 0 ? (
          <div className="p-8 rounded-2xl bg-white border border-zinc-200 text-center text-sm text-zinc-600">
            لا توجد مقالات مطابقة لبحثك.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {posts.map((post) => (
                <Link
                  key={post.path}
                  href={`/${post.path}/`}
                  className="group rounded-2xl bg-white border border-zinc-200 hover:border-[#e11d35] overflow-hidden flex flex-col transition-all"
                >
                  <div className="aspect-[16/9] bg-[#f6f6f8] border-b border-black/5 flex items-center justify-center overflow-hidden">
                    {post.image ? (
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    ) : (
                      <BookOpen className="w-8 h-8 text-zinc-300" />
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <h3 className="font-extrabold text-base text-[#0a0a0b] leading-snug line-clamp-2 group-hover:text-[#b51226] transition-colors">
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="text-xs text-zinc-600 leading-relaxed line-clamp-2">
                          {post.excerpt}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      {post.date ? (
                        <span className="text-zinc-500 inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#e11d35]" />
                          {formatArabicDate(post.date)}
                        </span>
                      ) : (
                        <span />
                      )}
                      <span className="font-bold text-[#e11d35] inline-flex items-center gap-1 shrink-0">
                        قراءة المقال
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {showPagination && (
              <nav
                aria-label="ترقيم صفحات المقالات"
                className="mt-10 flex flex-wrap items-center justify-center gap-2"
              >
                {normalizedPage > 1 && (
                  <a
                    href={pageHref(normalizedPage - 1)}
                    rel="prev"
                    className="px-4 py-2.5 rounded-xl bg-white border border-zinc-300 hover:border-[#070708] text-sm font-bold text-[#070708] transition-colors min-h-[44px] inline-flex items-center"
                  >
                    السابق
                  </a>
                )}
                {Array.from({ length: BLOG_TOTAL_PAGES }, (_, i) => i + 1).map(
                  (pageNumber) => {
                    const isActive = pageNumber === normalizedPage;
                    return (
                      <a
                        key={pageNumber}
                        href={pageHref(pageNumber)}
                        aria-current={isActive ? "page" : undefined}
                        aria-label={
                          pageNumber === 1
                            ? "الصفحة 1"
                            : `الصفحة ${pageNumber}`
                        }
                        className={`min-w-[44px] min-h-[44px] px-3 py-2.5 rounded-xl text-sm font-extrabold inline-flex items-center justify-center transition-colors ${
                          isActive
                            ? "bg-[#e11d35] text-white"
                            : "bg-white border border-zinc-300 text-[#070708] hover:border-[#e11d35] hover:text-[#b51226]"
                        }`}
                      >
                        {pageNumber}
                      </a>
                    );
                  }
                )}
                {normalizedPage < BLOG_TOTAL_PAGES && (
                  <a
                    href={pageHref(normalizedPage + 1)}
                    rel="next"
                    className="px-4 py-2.5 rounded-xl bg-white border border-zinc-300 hover:border-[#070708] text-sm font-bold text-[#070708] transition-colors min-h-[44px] inline-flex items-center"
                  >
                    التالي
                  </a>
                )}
              </nav>
            )}

            {isSearching && (
              <p className="mt-8 text-center text-xs font-bold text-zinc-500">
                نتائج البحث: {posts.length} مقالاً —{" "}
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-[#b51226] hover:underline cursor-pointer"
                >
                  مسح البحث
                </button>
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
