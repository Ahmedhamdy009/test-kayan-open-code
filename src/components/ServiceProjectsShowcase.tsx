import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import portfolioMedia from "@/data/portfolio-media.json";
import portfolioDetails from "@/data/portfolio-details.json";
import { getImgDims, getSrcSet } from "@/data/image-dims";
import { KAYAN_PROJECT_COUNT } from "@/data/kayan-data";
import { SERVICE_PROJECTS, ServiceProjectKey } from "@/data/service-projects";

interface PortfolioMediaItem {
  path: string;
  title: string;
  image: string;
  liveUrl?: string;
}
interface PortfolioDetailItem {
  sector?: string;
  market?: string;
  scope?: string;
  highlight?: string;
}

const MEDIA = portfolioMedia as PortfolioMediaItem[];
const DETAILS = portfolioDetails as Record<string, PortfolioDetailItem>;

export default function ServiceProjectsShowcase({
  service,
  eyebrow = "نماذج حقيقية من أعمالنا",
  title = "مشاريع حقيقية من سابقة أعمالنا",
  description,
}: {
  service: ServiceProjectKey;
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  const projects = (SERVICE_PROJECTS[service] || [])
    .map((ref) => {
      const projectPath = typeof ref === "string" ? ref : ref.path;
      const media = MEDIA.find((m) => m.path === projectPath);
      if (!media) return null;
      const title = typeof ref === "string" ? media.title : ref.title || media.title;
      return { ...media, ...(DETAILS[projectPath] || {}), title };
    })
    .filter(Boolean) as (PortfolioMediaItem & PortfolioDetailItem)[];

  if (projects.length === 0) return null;

  return (
    <section className="py-14 sm:py-20 bg-[#070708] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#e11d35]" />
              {eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">{title}</h2>
            {description && (
              <p className="text-sm sm:text-base text-zinc-300 leading-[1.85]">{description}</p>
            )}
          </div>
          <Link
            href="/سابقة-الاعمال/"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-[#ff8a98] min-h-[44px] py-2 shrink-0"
          >
            <span>تصفح {KAYAN_PROJECT_COUNT} مشروعاً</span>
            <ArrowLeft className="w-4 h-4 text-[#e11d35]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((ex) => {
            const dims = getImgDims(ex.image);
            return (
              <article
                key={ex.path}
                className="rounded-2xl bg-[#111116] border border-white/10 hover:border-[#e11d35]/60 overflow-hidden transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[2.15/1] bg-[#0b0b0f] border-b border-white/10 overflow-hidden">
                    <img
                      src={ex.image}
                      srcSet={getSrcSet(ex.image)}
                      sizes="(max-width: 768px) 100vw, 400px"
                      width={dims.width}
                      height={dims.height}
                      loading="lazy"
                      decoding="async"
                      alt={`مثال حي: ${ex.title}`}
                      className="w-full h-full object-contain bg-[#0b0b0f]"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#ff8a98]">
                        {[ex.market, ex.sector].filter(Boolean).join(" • ") || "مشروع منفذ"}
                      </span>
                      {ex.liveUrl && (
                        <span className="text-xs font-mono text-zinc-400 truncate max-w-[150px]" dir="ltr">
                          {ex.liveUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                      {ex.title}
                    </h3>
                    {ex.scope && (
                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{ex.scope}</p>
                    )}
                    {ex.highlight && (
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        <span className="text-[#ff8a98] font-bold">أبرز ما يميز المشروع: </span>
                        {ex.highlight}
                      </p>
                    )}
                  </div>
                </div>
                <div className="px-5 py-3.5 border-t border-white/10 flex items-center justify-between gap-3">
                  <Link
                    href={`/${ex.path}/`}
                    className="text-xs font-bold text-white hover:text-[#ff8a98] inline-flex items-center gap-1 min-h-[40px]"
                  >
                    <span>التفاصيل</span>
                    <ArrowLeft className="w-3.5 h-3.5 text-[#e11d35]" />
                  </Link>
                  {ex.liveUrl && (
                    <a
                      href={ex.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-zinc-300 hover:text-white inline-flex items-center gap-1 min-h-[40px]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>معاينة حية</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
