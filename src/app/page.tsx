import Link from "next/link";
import { ArrowLeft, Phone, ArrowUpLeft } from "lucide-react";
import { KAYAN_BRAND, PARTNER_LOGOS } from "@/data/kayan-data";
import { getImgDims, getSrcSet } from "@/data/image-dims";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import seoRoutes from "@/data/kayan-seo-routes.json";
import blogCardsData from "@/data/blog-cards.json";
import HeroShowcaseV2 from "@/components/HeroShowcaseV2";
import ServicesStageV2 from "@/components/ServicesStageV2";
import PortfolioGalleryV2 from "@/components/PortfolioGalleryV2";
import IndustriesSectionV2 from "@/components/IndustriesSectionV2";
import QuoteBuilder from "@/components/QuoteBuilder";
import ProcessTimelineV2 from "@/components/ProcessTimelineV2";
import TestimonialsEditorialV2 from "@/components/TestimonialsEditorialV2";
import InfrastructureSectionV4 from "@/components/InfrastructureSectionV4";
import FaqAccordion from "@/components/FaqAccordion";
import ContactSection from "@/components/ContactSection";

const TICKER_WORDS = [
  "تصميم مواقع احترافية",
  "هندسة ويب سريعة",
  "تصدر نتائج جوجل",
  "متاجر عالية التحويل",
  "تطبيقات جوال ذكية",
  "هوية تجارية مؤثرة",
];

// Measured luminance-matched backgrounds so zero logo is ever invisible or washed out (case-insensitive!)
const LIGHT_INK_LOGOS = [
  "3omrtk-logo",
  "artlogo",
  "lawer",
  "mayslogo",
  "new-logo-25d3fbd9",
  "logo1-e3f6e4c1",
];

function isLightInkLogo(url: string) {
  const low = url.toLowerCase();
  return LIGHT_INK_LOGOS.some((fn) => low.includes(fn));
}

export default function HomePage() {
  // Compact 3-article strip on homepage: latest articles first (full archive lives at /أفضل-شركات-تصميم-مواقع-انترنت/)
  type LatestCard = { path: string; title: string; date: string; excerpt: string; image: string };
  const latestPosts = (Object.values(blogCardsData) as LatestCard[])
    .filter((p) => p.date && p.image)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
  const stripPosts = latestPosts;

  const logoRowA = PARTNER_LOGOS.slice(0, 7);
  const logoRowB = PARTNER_LOGOS.slice(7);

  return (
    <>
      {/* 1. FULL-WIDTH HERO + ATOMIC SYNCED LIVE BROWSER SHOWCASE */}
      <HeroShowcaseV2 />

      {/* 2. COMPACT MANIFESTO TICKER + LUMINANCE-MATCHED CLIENT LOGO WALL */}
      <section className="bg-[#0e0e11] text-white border-y border-white/10 overflow-hidden marquee-pause">
        <div className="py-4 border-b border-white/10 overflow-hidden">
          <div className="animate-marquee-ticker items-center gap-10 whitespace-nowrap">
            {[...TICKER_WORDS, ...TICKER_WORDS, ...TICKER_WORDS].map((word, i) => (
              <span
                key={`${word}-${i}`}
                aria-hidden={i >= TICKER_WORDS.length ? true : undefined}
                className="inline-flex items-center gap-10"
              >
                <span
                  className={`text-lg sm:text-3xl font-black ${
                    i % 2 === 0 ? "text-white" : "text-stroke-white"
                  }`}
                >
                  {word}
                </span>
                <span className="w-2 h-2 rotate-45 bg-[#e11d35] inline-block shrink-0" />
              </span>
            ))}
          </div>
        </div>

        <div className="py-6 bg-white space-y-3.5 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between text-xs font-bold text-zinc-600">
            <span>شركاء النجاح — علامات تجارية ومؤسسات وثقت في كيان ميديا</span>
            <span className="text-[#e11d35] font-extrabold">+500 عميل</span>
          </div>

          <div className="overflow-hidden marquee-fade">
            <div className="animate-marquee-slow items-center gap-5 px-4">
              {[...logoRowA, ...logoRowA, ...logoRowA].map((logo, idx) => {
                const darkTile = isLightInkLogo(logo);
                return (
                  <div
                    key={`a-${idx}`}
                    aria-hidden={idx >= logoRowA.length ? true : undefined}
                    className={`h-20 w-44 px-4 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      darkTile
                        ? "bg-[#111116] border-white/10 hover:border-[#e11d35]/60"
                        : "bg-[#f6f6f8] border-black/10 hover:border-[#e11d35]/40"
                    }`}
                  >
                    <img
                      src={logo}
                      srcSet={getSrcSet(logo)}
                      sizes="160px"
                      width={getImgDims(logo).width}
                      height={getImgDims(logo).height}
                      alt="شريك نجاح كيان ميديا"
                      className="max-h-12 max-w-[136px] object-contain"
                      loading="lazy"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="overflow-hidden marquee-fade">
            <div className="animate-marquee-reverse items-center gap-5 px-4">
              {[...logoRowB, ...logoRowB, ...logoRowB].map((logo, idx) => {
                const darkTile = isLightInkLogo(logo);
                return (
                  <div
                    key={`b-${idx}`}
                    aria-hidden={idx >= logoRowB.length ? true : undefined}
                    className={`h-20 w-44 px-4 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 ${
                      darkTile
                        ? "bg-[#111116] border-white/10 hover:border-[#e11d35]/60"
                        : "bg-[#f6f6f8] border-black/10 hover:border-[#e11d35]/40"
                    }`}
                  >
                    <img
                      src={logo}
                      srcSet={getSrcSet(logo)}
                      sizes="160px"
                      width={getImgDims(logo).width}
                      height={getImgDims(logo).height}
                      alt="شريك نجاح كيان ميديا"
                      className="max-h-12 max-w-[136px] object-contain"
                      loading="lazy"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE SPLIT-SCREEN SERVICES STAGE (Stakeholder Favorite — Kept Intact!) */}
      <ServicesStageV2 />

      {/* 4. REAL-SCREENSHOT FLAGSHIP PORTFOLIO GALLERY */}
      <PortfolioGalleryV2 />

      {/* 5. INTERACTIVE QUOTE BUILDER (Moved higher right after Portfolio to capture hot leads!) */}
      <QuoteBuilder />

      {/* 6. INDUSTRY SOLUTIONS BLUEPRINTS (Compact Sector Switcher) */}
      <IndustriesSectionV2 />

      {/* 7. SCROLL-LINKED EXECUTION TIMELINE */}
      <ProcessTimelineV2 />

      {/* 8. AUTO-SLIDER TESTIMONIALS + 2 REAL YOUTUBE VIDEOS + VALUES */}
      <TestimonialsEditorialV2 />

      {/* 9. INFRASTRUCTURE, HOSTING MARQUEE, RED/BLACK/WHITE PAYMENTS & HONEST MATRIX */}
      <InfrastructureSectionV4 />

      {/* 10. SPLIT FAQ + DIRECT EXPERT CALLOUT */}
      <section className="py-14 sm:py-16 bg-[#f6f6f8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              الأسئلة الشائعة
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-[#070708] leading-tight">
              إجابات واضحة قبل بدء مشروعك
            </h2>
            <p className="text-sm text-zinc-700 leading-relaxed">
              لم تجد إجابة سؤالك؟ تحدث مباشرةً مع مستشارنا — نسعد بالرد عليك خلال ساعات العمل الرسمية.
            </p>
            <Link
              href="/web-design-company-in-egypt/"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#b51226] hover:text-[#070708] transition-colors"
            >
              شركة تصميم مواقع في مصر — دليل الاختيار والتنفيذ
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="flex flex-col gap-2.5 pt-1">
              <a
                href={`tel:${KAYAN_BRAND.phone}`}
                className="py-3.5 px-5 rounded-xl bg-[#070708] hover:bg-[#e11d35] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                اتصل: <span dir="ltr">{KAYAN_BRAND.phone}</span>
              </a>
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-5 rounded-xl bg-white border border-black/15 hover:border-[#007a52] text-[#070708] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#007a52]" />
                اسألنا عبر واتساب
              </a>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion />
          </div>
        </div>
      </section>

      {/* 11. COMPACT 3-CARD FRESH ARTICLES STRIP (Moved BEFORE Contact so Contact closes the page!) */}
      <section className="py-12 sm:py-14 bg-white border-t border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold text-[#e11d35] mb-1">المكتبة المعرفية</p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#070708]">
                أحدث مقالات كيان ميديا
              </h2>
            </div>
            <Link
              href="/أفضل-شركات-تصميم-مواقع-انترنت/"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#070708] hover:text-[#e11d35] transition-colors"
            >
              تصفح كل المقالات ({seoRoutes.posts.filter((p) => p.path !== "التسويق-الالكتروني").length})
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stripPosts.map((post) => (
              <Link
                key={post.path}
                href={`/${post.path}/`}
                className="group rounded-2xl overflow-hidden bg-[#f6f6f8] border border-black/10 hover:border-[#e11d35] transition-all flex flex-col"
              >
                <div className="aspect-[16/9] bg-zinc-200 overflow-hidden">
                  {post.image && (
                    <img
                      src={post.image}
                      width={getImgDims(post.image).width}
                      height={getImgDims(post.image).height}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <h3 className="text-base font-extrabold text-[#070708] group-hover:text-[#e11d35] leading-snug line-clamp-3 transition-colors">
                    {post.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-zinc-700 group-hover:text-[#e11d35]">
                    اقرأ المقال
                    <ArrowUpLeft className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CLOSING HIGH-CONTRAST CONTACT & HONEST VALIDATED FORM */}
      <ContactSection />
    </>
  );
}
