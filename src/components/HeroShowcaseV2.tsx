"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Phone,
  ExternalLink,
  CheckCircle2,
  Lock,
  Globe,
} from "lucide-react";
import { KAYAN_BRAND, KAYAN_PROJECT_COUNT } from "@/data/kayan-data";
import { getImgDims, getSrcSet } from "@/data/image-dims";
import { AnimatedCounter } from "@/components/MotionPrimitives";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

// All 5 projects use compressed self-hosted WebP screenshots (93.6% smaller, ~174 KB total!)
const HERO_PROJECTS = [
  {
    title: "شركة سنود الفندقية",
    domain: "snoodhotels.sa",
    tag: "ضيافة وفنادق • السعودية",
    image: "/images/projects/snoodhotels.webp",
    liveUrl: "https://www.snoodhotels.sa/",
  },
  {
    title: "الميس للتموين والإعاشة",
    domain: "almays.com.sa",
    tag: "موقع مؤسسي • السعودية",
    image: "/images/projects/almays.webp",
    liveUrl: "https://almays.com.sa/",
  },
  {
    title: "مؤسسة المشكاة للنجف",
    domain: "elmishkah.com",
    tag: "متجر وهوية رقمية • مصر",
    image: "/images/projects/elmishkah.webp",
    liveUrl: "https://elmishkah.com/",
  },
  {
    title: "أوديو مصر",
    domain: "audiomisr.com",
    tag: "منصة ومنتجات صوتية • مصر",
    image: "/images/projects/audiomisr.webp",
    liveUrl: "https://www.audiomisr.com/",
  },
  {
    title: "أكاديمية لندن للتدريب",
    domain: "lcentre.co.uk",
    tag: "أكاديمية دولية • بريطانيا",
    image: "/images/projects/lcentre.webp",
    liveUrl: "https://lcentre.co.uk/",
  },
];

export default function HeroShowcaseV2() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_PROJECTS.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [paused]);

  const current = HERO_PROJECTS[active];

  return (
    <section
      className="relative w-full min-h-[calc(100vh-108px)] flex flex-col justify-between bg-editorial-dark bg-[#070708] bg-fine-noise text-white overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Full-width cinematic ambient aura */}
      <div className="absolute top-[-10%] right-[8%] w-[640px] h-[640px] rounded-full bg-[#e11d35]/16 blur-[170px] pointer-events-none" />
      <div className="absolute bottom-[-15%] left-[5%] w-[520px] h-[520px] rounded-full bg-[#e11d35]/10 blur-[160px] pointer-events-none" />
      <div className="absolute top-0 right-[10%] w-px h-full bg-gradient-to-b from-white/10 via-white/[0.02] to-transparent pointer-events-none hidden lg:block" />
      <div className="absolute top-0 left-[6%] w-px h-full bg-gradient-to-b from-[#e11d35]/30 via-transparent to-transparent pointer-events-none hidden lg:block" />

      <div className="w-full max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20 pt-6 pb-8 lg:pt-8 lg:pb-10 relative z-10 flex-1 flex items-start lg:items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-6 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.05] border border-white/10 text-xs font-semibold text-zinc-200"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e11d35] opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e11d35]" />
              </span>
              <span>حلول رقمية وتصميم مواقع منذ 2008</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl xl:text-[50px] font-black leading-[1.3] text-white text-balance"
            >
              <span className="block">أفضل شركة تصميم مواقع{" "}</span>
              <span className="block mt-1">
                <span className="text-[#ff475f]">وسيو</span> في{" "}
                <span className="inline-block border-b-4 border-[#e11d35] pb-1.5 text-white">
                  مصر والوطن العربي
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-2xl"
            >
              <strong className="text-white">كيان ميديا</strong> تحوّل أفكارك إلى منصات رقمية
              ومواقع ومتاجر إلكترونية سريعة وتطوير تطبيقات وخطط سيو متقدمة منذ عام 2008.
            </motion.p>

            {/* Quiet single-line market presence indicator */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold text-zinc-300"
            >
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e11d35]" />
                مصر
              </span>
              <span className="text-white/25">•</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e11d35]" />
                السعودية
              </span>
              <span className="text-white/25">•</span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#e11d35]" />
                الوطن العربي
              </span>
            </motion.p>

            {/* Disciplined CTA Hierarchy: 1 Dominant Primary + Calm Secondary Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1"
            >
              <a
                href="#quote-builder"
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white font-extrabold text-sm sm:text-base shadow-[0_14px_40px_-10px_rgba(225,29,53,0.6)] transition-all hover:-translate-y-0.5"
              >
                <span>اطلب مشروعك الآن</span>
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </a>
              <a
                href={`tel:${KAYAN_BRAND.phone}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-zinc-100 font-bold text-sm transition-all"
              >
                <Phone className="w-4 h-4 text-[#ff475f]" />
                <span>اتصل الآن</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-zinc-300"
            >
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                  "مرحباً كيان ميديا، أرغب في الاستفسار عن تصميم موقع أو خدمة لمشروعي."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-300 hover:text-emerald-200 font-bold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>واتساب مباشر</span>
              </a>
              <span className="text-white/25">•</span>
              <span className="inline-flex items-center gap-1.5 text-zinc-200 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#e11d35]" />
                اطلب تحليل موقعك مجاناً
              </span>
              <span className="text-white/25">•</span>
              <Link
                href="/خدماتنا/"
                className="inline-flex items-center gap-1 text-zinc-200 hover:text-white font-semibold transition-colors"
              >
                <span>كل الخدمات</span>
                <ArrowLeft className="w-3.5 h-3.5 text-[#ff6b7d]" />
              </Link>
            </motion.div>
          </div>

          {/* Atomic Synced Full-Frame Browser Stage (ZERO image/domain mismatch, ZERO cropping!) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="rounded-2xl p-1.5 bg-gradient-to-br from-white/20 via-white/5 to-[#e11d35]/25 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)]">
              <div className="rounded-[13px] overflow-hidden bg-[#0e0e13] border border-white/10">
                {/* Keyed atomic wrapper ensures chrome URL, screenshot, and caption always match 100%! */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.domain}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    {/* Browser Bar */}
                    <div className="h-10 px-4 bg-[#17171f] border-b border-white/10 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#e11d35]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                        <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                      </div>
                      <div
                        dir="ltr"
                        className="flex-1 max-w-[290px] bg-black/55 border border-white/10 rounded-lg px-3 py-1 text-[11px] text-zinc-200 font-mono truncate flex items-center justify-center gap-1.5"
                      >
                        <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span className="truncate">{current.domain}</span>
                      </div>
                      <a
                        href={current.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="فتح الموقع الحي"
                        className="text-zinc-300 hover:text-white inline-flex items-center gap-1 text-[10px] font-bold shrink-0"
                      >
                        <Globe className="w-3.5 h-3.5 text-[#e11d35]" />
                        <span className="hidden sm:inline">مباشر</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                    {/* Wide 2.15:1 Frame matches actual screenshot dimensions -> ZERO awkward crop! */}
                    <div className="relative aspect-[2.15/1] bg-[#0b0b0f] overflow-hidden">
                      <img
                        src={current.image}
                        srcSet={getSrcSet(current.image)}
                        sizes="(max-width: 1024px) 100vw, 680px"
                        width={getImgDims(current.image).width}
                        height={getImgDims(current.image).height}
                        fetchPriority="high"
                        decoding="async"
                        alt={current.title}
                        className="w-full h-full object-contain bg-[#0b0b0f]"
                      />
                    </div>

                    {/* Clean Footer Caption Bar (sits BELOW image so nothing covers hero design!) */}
                    <div className="px-4 py-3 bg-[#14141b] border-t border-white/10 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-2 h-2 rounded-full bg-[#e11d35] shrink-0" />
                        <p className="text-white font-extrabold text-sm truncate">
                          {current.title}
                        </p>
                        <span className="hidden sm:inline text-xs text-zinc-400 truncate">
                          {current.tag}
                        </span>
                      </div>
                      <a
                        href={current.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-[#ff8a98] hover:text-white inline-flex items-center gap-1 shrink-0 transition-colors"
                      >
                        معاينة الموقع
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Project Switcher Row */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 flex-wrap">
                {HERO_PROJECTS.map((proj, idx) => (
                  <button
                    key={proj.domain}
                    type="button"
                    onClick={() => setActive(idx)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                      active === idx
                        ? "text-white bg-[#e11d35]"
                        : "text-zinc-300 bg-white/[0.05] hover:text-white border border-white/10"
                    }`}
                  >
                    {proj.title.split(" ").slice(0, 2).join(" ")}
                  </button>
                ))}
              </div>
              <Link
                href="/سابقة-الاعمال/"
                className="text-xs font-bold text-zinc-300 hover:text-[#e11d35] inline-flex items-center gap-1 transition-colors"
              >
                تصفح {KAYAN_PROJECT_COUNT} مشروعاً مميزاً
                <ArrowLeft className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width Glass KPI Strip (matching official Kayan Media published counters) */}
      <div className="w-full bg-white/[0.03] backdrop-blur-md border-t border-white/10 relative z-10">
        <div className="max-w-[1640px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
          <div className="border-r-2 border-[#e11d35] pr-4">
            <div className="text-3xl sm:text-4xl font-black text-white leading-none">
              <AnimatedCounter target={4500} />
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 mt-1.5">تصميم احترافي منذ التأسيس</p>
          </div>
          <div className="border-r border-white/15 pr-4">
            <div className="text-3xl sm:text-4xl font-black text-white leading-none">
              <AnimatedCounter target={500} />
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 mt-1.5">عميل وشريك نجاح</p>
          </div>
          <div className="border-r border-white/15 pr-4">
            <div className="text-3xl sm:text-4xl font-black text-white leading-none">
              <AnimatedCounter target={220} />
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 mt-1.5">موقع مهيأ لمحركات البحث</p>
          </div>
          <div className="border-r border-white/15 pr-4">
            <div className="text-3xl sm:text-4xl font-black text-[#e11d35] leading-none">
              <AnimatedCounter target={15} />
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 mt-1.5">أكثر من 15 عاماً منذ 2008</p>
          </div>
        </div>
      </div>
    </section>
  );
}
