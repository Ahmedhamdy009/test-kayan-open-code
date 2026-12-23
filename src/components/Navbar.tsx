"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  ChevronDown,
  Menu,
  X,
  ArrowLeft,
  Globe,
  ShoppingBag,
  TrendingUp,
  Smartphone,
  Megaphone,
  Palette,
  Layers,
  ShieldCheck,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { KAYAN_BRAND, KAYAN_PROJECT_COUNT, KAYAN_SERVICES, MAIN_NAV } from "@/data/kayan-data";
import { getImgDims, getSrcSet } from "@/data/image-dims";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "web-design": Globe,
  ecommerce: ShoppingBag,
  seo: TrendingUp,
  "mobile-apps": Smartphone,
  marketing: Megaphone,
  branding: Palette,
  "erp-crm": Layers,
  "hosting-support": ShieldCheck,
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const megaTriggerRef = useRef<HTMLAnchorElement | null>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement | null>(null);
  const suppressFocusOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (megaOpen) {
          suppressFocusOpenRef.current = true;
          setMegaOpen(false);
          megaTriggerRef.current?.focus();
          window.requestAnimationFrame(() => {
            suppressFocusOpenRef.current = false;
          });
        }
        if (mobileOpen) {
          setMobileOpen(false);
          mobileTriggerRef.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [megaOpen, mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const coreServices = KAYAN_SERVICES.filter((s) =>
    ["web-design", "ecommerce", "mobile-apps", "erp-crm"].includes(s.id)
  );
  const growthServices = KAYAN_SERVICES.filter((s) =>
    ["seo", "marketing", "branding", "hosting-support"].includes(s.id)
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#070708]/95 backdrop-blur-xl border-b border-white/10 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.85)]"
          : "bg-[#070708]/80 backdrop-blur-md border-b border-white/5"
      }`}
    >
      {/* Slim Executive Utility Bar — crisp legible contrast */}
      <div className="hidden lg:block border-b border-white/[0.08] bg-black/75">
        <div className="max-w-[1640px] mx-auto px-6 lg:px-14 xl:px-20 h-8 flex items-center justify-between text-xs text-zinc-200">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e11d35]" />
              خبرة رقمية منذ 2008 في مصر والسعودية
            </span>
            <span className="text-white/20">|</span>
            <span className="text-zinc-200">فروعنا: مدينة نصر • المعادي</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`mailto:${KAYAN_BRAND.emailPrimary}`}
              className="hover:text-white transition-colors font-mono text-zinc-200"
            >
              {KAYAN_BRAND.emailPrimary}
            </a>
            <span className="text-white/20">|</span>
            <a
              href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                "مرحباً كيان ميديا، أرغب في الاستفسار عن خدماتكم."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 font-bold transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              واتساب سريع
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-14 xl:px-20 h-[72px] lg:h-[76px] flex items-center justify-between gap-4 relative">
        {/* Brand Mark — full-color red K mark + crisp white wordmark */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <div className="h-12 lg:h-[60px] flex items-center">
            <img
              src={KAYAN_BRAND.logoDarkUrl}
              width={getImgDims(KAYAN_BRAND.logoDarkUrl).width}
              height={getImgDims(KAYAN_BRAND.logoDarkUrl).height}
              alt={KAYAN_BRAND.name}
              className="h-11 lg:h-[58px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="hidden xl:flex flex-col leading-none border-r border-white/15 pr-3">
            <span className="text-white font-black text-base">كيان ميديا</span>
            <span className="text-[11px] text-[#ff8a98] font-bold mt-1">
              حلول رقمية متكاملة
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {MAIN_NAV.map((item) =>
            item.hasMega ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
                onFocus={() => {
                  if (!suppressFocusOpenRef.current) setMegaOpen(true);
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                    setMegaOpen(false);
                  }
                }}
              >
                <Link
                  ref={megaTriggerRef}
                  href={item.href}
                  aria-haspopup="true"
                  aria-expanded={megaOpen}
                  aria-controls="services-mega-menu"
                  className={`px-3.5 py-2.5 text-sm font-semibold flex items-center gap-1.5 rounded-xl transition-all ${
                    megaOpen
                      ? "text-white bg-white/10"
                      : "text-zinc-200 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#e11d35] transition-transform duration-200 ${
                      megaOpen ? "rotate-180" : ""
                    }`}
                  />
                </Link>

                {/* Full-Width 3-Column Enterprise Mega-Menu */}
                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      id="services-mega-menu"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="fixed left-1/2 -translate-x-1/2 top-[108px] w-[min(1120px,calc(100vw-2rem))] pt-2 z-50"
                    >
                      <div className="bg-[#0d0d11]/98 backdrop-blur-2xl border border-white/12 rounded-2xl shadow-[0_32px_90px_-15px_rgba(0,0,0,0.9)] overflow-hidden grid grid-cols-12">
                        {/* Column 1: Development & Systems */}
                        <div className="col-span-4 p-5 border-l border-white/8">
                          <div className="flex items-center justify-between mb-3 px-2">
                            <span className="text-[11px] font-extrabold text-[#ff6b7d]">
                              التطوير والبرمجة
                            </span>
                            <span className="text-[10px] font-mono text-zinc-500">04</span>
                          </div>
                          <div className="space-y-1">
                            {coreServices.map((srv) => {
                              const Icon = SERVICE_ICONS[srv.id] || Globe;
                              return (
                                <Link
                                  key={srv.id}
                                  href={srv.href}
                                  onClick={() => setMegaOpen(false)}
                                  className="group p-2.5 rounded-xl hover:bg-white/[0.06] flex items-start gap-3 transition-all border border-transparent hover:border-white/10"
                                >
                                  <span className="w-9 h-9 rounded-lg bg-white/[0.06] group-hover:bg-[#e11d35] text-zinc-300 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                                    <Icon className="w-4 h-4" />
                                  </span>
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2">
                                      <span className="text-white font-bold text-sm group-hover:text-[#ff6b7d] transition-colors truncate">
                                        {srv.title}
                                      </span>
                                      {srv.badge && (
                                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#e11d35]/20 text-[#ff8a98] font-bold shrink-0">
                                          {srv.badge}
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-zinc-400 text-[11px] leading-relaxed mt-0.5 line-clamp-2">
                                      {srv.shortDesc}
                                    </p>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>

                        {/* Column 2: Growth & Infrastructure */}
                        <div className="col-span-4 p-5 border-l border-white/8">
                          <div className="flex items-center justify-between mb-3 px-2">
                            <span className="text-[11px] font-extrabold text-[#ff6b7d]">
                              النمو والتسويق والهوية
                            </span>
                            <span className="text-[10px] font-mono text-zinc-500">04</span>
                          </div>
                          <div className="space-y-1">
                            {growthServices.map((srv) => {
                              const Icon = SERVICE_ICONS[srv.id] || Globe;
                              return (
                                <Link
                                  key={srv.id}
                                  href={srv.href}
                                  onClick={() => setMegaOpen(false)}
                                  className="group p-2.5 rounded-xl hover:bg-white/[0.06] flex items-start gap-3 transition-all border border-transparent hover:border-white/10"
                                >
                                  <span className="w-9 h-9 rounded-lg bg-white/[0.06] group-hover:bg-[#e11d35] text-zinc-300 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                                    <Icon className="w-4 h-4" />
                                  </span>
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2">
                                      <span className="text-white font-bold text-sm group-hover:text-[#ff6b7d] transition-colors truncate">
                                        {srv.title}
                                      </span>
                                      {srv.badge && (
                                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#e11d35]/20 text-[#ff8a98] font-bold shrink-0">
                                          {srv.badge}
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-zinc-400 text-[11px] leading-relaxed mt-0.5 line-clamp-2">
                                      {srv.shortDesc}
                                    </p>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>

                        {/* Column 3: Live Spotlight Case Study */}
                        <div className="col-span-4 p-5 bg-gradient-to-b from-[#17171d] to-[#0b0b0e] flex flex-col justify-between">
                          <div>
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#ff6b7d] mb-3">
                              <Sparkles className="w-3 h-3" />
                              من سابقة أعمالنا الحية
                            </span>
                            <div className="rounded-xl overflow-hidden border border-white/10 mb-3 bg-black">
                              <img
                                src="/images/projects/snoodhotels.webp"
                                srcSet={getSrcSet("/images/projects/snoodhotels.webp")}
                                sizes="340px"
                                width={1280}
                                height={584}
                                loading="lazy"
                                alt="شركة سنود الفندقية"
                                className="w-full aspect-[2.1/1] object-contain bg-[#0b0b0f]"
                              />
                            </div>
                            <p className="text-white font-extrabold text-sm">
                              شركة سنود الفندقية — السعودية
                            </p>
                            <p className="text-zinc-400 text-[11px] leading-relaxed mt-1">
                              تصميم منصة ضيافة فاخرة بهوية متكاملة وتهيئة لمحركات البحث.
                            </p>
                          </div>

                          <div className="space-y-2 pt-4 mt-3 border-t border-white/10">
                            <div className="flex gap-2">
                              <a
                                href="https://www.snoodhotels.sa/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold inline-flex items-center justify-center gap-1"
                              >
                                <ExternalLink className="w-3 h-3" />
                                معاينة حية
                              </a>
                              <Link
                                href="/سابقة-الاعمال/"
                                onClick={() => setMegaOpen(false)}
                                className="flex-1 py-2 rounded-lg bg-white text-[#070708] hover:bg-zinc-200 text-[11px] font-extrabold inline-flex items-center justify-center gap-1"
                              >
                                {KAYAN_PROJECT_COUNT} مشروعاً
                              </Link>
                            </div>
                            <a
                              href={`tel:${KAYAN_BRAND.phone}`}
                              className="w-full py-2.5 rounded-lg bg-[#e11d35] hover:bg-[#be1227] text-white text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-colors"
                            >
                              <Phone className="w-3.5 h-3.5" />
                              استشارة مجانية — اتصل الآن
                            </a>
                          </div>
                        </div>

                        {/* Bottom quick bar inside mega menu */}
                        <div className="col-span-12 px-6 py-3 bg-black/60 border-t border-white/8 flex items-center justify-between text-xs">
                          <span className="text-zinc-400">
                            هل تبحث عن خطة شاملة لمشروعك؟ نرد خلال دقائق عبر الهاتف وواتساب.
                          </span>
                          <Link
                            href="/خدماتنا/"
                            onClick={() => setMegaOpen(false)}
                            className="font-bold text-[#ff6b7d] hover:text-white inline-flex items-center gap-1 transition-colors"
                          >
                            استعراض دليل الخدمات الكامل
                            <ArrowLeft className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="px-3.5 py-2.5 text-sm font-semibold text-zinc-200 hover:text-white rounded-xl hover:bg-white/[0.06] transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={`tel:${KAYAN_BRAND.phone}`}
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-white/15 text-white hover:border-[#e11d35] hover:bg-[#e11d35]/10 text-sm font-bold transition-all"
          >
            <Phone className="w-4 h-4 text-[#e11d35]" />
            <span dir="ltr">{KAYAN_BRAND.phone}</span>
          </a>

          <Link
            href="/طلب-عرض-سعر/"
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white text-sm font-extrabold shadow-[0_8px_24px_-6px_rgba(225,29,53,0.65)] transition-all hover:-translate-y-0.5"
          >
            <span>اطلب عرض سعر</span>
            <ArrowLeft className="w-4 h-4 hidden sm:inline" />
          </Link>

          <button
            ref={mobileTriggerRef}
            type="button"
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-xl border border-white/15 text-white hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#070708] border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-5 pb-24 space-y-2 max-h-[calc(100vh-4rem)] overflow-y-auto">
              {MAIN_NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 rounded-xl text-white font-bold hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors"
                >
                  {item.label}
                </Link>
              ))}

              <div className="pt-3 mt-3 border-t border-white/10">
                <p className="text-xs font-bold text-[#ff6b7d] px-4 mb-2">أبرز الخدمات</p>
                <div className="grid grid-cols-1 gap-1">
                  {KAYAN_SERVICES.map((srv) => (
                    <Link
                      key={srv.id}
                      href={srv.href}
                      onClick={() => setMobileOpen(false)}
                      className="px-4 py-2.5 rounded-lg text-sm text-zinc-300 hover:text-white hover:bg-white/5 flex items-center justify-between"
                    >
                      <span>{srv.title}</span>
                      <ArrowLeft className="w-3.5 h-3.5 text-[#e11d35]" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-white/10 grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${KAYAN_BRAND.phone}`}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#e11d35] text-white font-bold text-sm"
                >
                  <Phone className="w-4 h-4" />
                  اتصل الآن
                </a>
                <a
                  href={`https://wa.me/${KAYAN_BRAND.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white font-bold text-sm transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  واتساب
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
