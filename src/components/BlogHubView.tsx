"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Calendar, Search } from "lucide-react";
import seoRoutes from "@/data/kayan-seo-routes.json";
import blogDates from "@/data/blog-dates.json";

const DATE_MAP = blogDates as Record<string, string>;

function formatArabicDate(iso: string): string {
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

const PAGE_SIZE = 12;

export default function BlogHubView() {
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const posts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return seoRoutes.posts.filter((p) => {
      if (!q) return true;
      return p.title.toLowerCase().includes(q) || p.path.toLowerCase().includes(q);
    });
  }, [query]);

  const displayed = posts.slice(0, visibleCount);
  const remaining = posts.length - visibleCount;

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
              جميع المقالات المؤرشفة ({seoRoutes.posts.length})
            </h2>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-zinc-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="ابحث في المقالات..."
              aria-label="ابحث في المقالات"
              className="w-full pr-10 pl-4 py-3 rounded-xl bg-white border border-zinc-300 focus:border-[#e11d35] focus:outline-none text-sm"
            />
          </div>
        </div>

        {posts.length === 0 ? (
          <div className="p-8 rounded-2xl bg-white border border-zinc-200 text-center text-sm text-zinc-600">
            لا توجد مقالات مطابقة لبحثك.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayed.map((post) => {
                const date = DATE_MAP[post.path];
                return (
                  <Link
                    key={post.path}
                    href={`/${post.path}/`}
                    className="p-5 rounded-2xl bg-white border border-zinc-200 hover:border-[#e11d35] flex flex-col justify-between gap-4 transition-all"
                  >
                    <p className="font-bold text-sm text-[#0a0a0b] leading-relaxed line-clamp-3">
                      {post.title}
                    </p>
                    <div className="flex items-center justify-between text-xs">
                      {date ? (
                        <span className="text-zinc-500 inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#e11d35]" />
                          {formatArabicDate(date)}
                        </span>
                      ) : (
                        <span />
                      )}
                      <span className="font-bold text-[#e11d35] inline-flex items-center gap-1">
                        قراءة المقال
                        <ArrowLeft className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

            {remaining > 0 && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="px-8 py-4 rounded-xl bg-[#070708] hover:bg-[#e11d35] text-white font-extrabold text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  عرض المزيد من المقالات ({remaining} متبقية)
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
