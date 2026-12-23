"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  Phone,
  Globe,
  ShoppingBag,
  TrendingUp,
  Smartphone,
  Megaphone,
  Palette,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { KAYAN_BRAND, KAYAN_SERVICES } from "@/data/kayan-data";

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

export default function ServicesStageV2() {
  const [selectedId, setSelectedId] = useState(KAYAN_SERVICES[0].id);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const current = KAYAN_SERVICES.find((s) => s.id === selectedId) || KAYAN_SERVICES[0];
  const Icon = SERVICE_ICONS[current.id] || Globe;

  const handleSelectService = (id: string) => {
    setSelectedId(id);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      window.requestAnimationFrame(() => {
        panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
  };

  return (
    <section id="services" className="py-20 sm:py-28 bg-white border-b border-black/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-black/10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-3">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              قدراتنا وخدماتنا المتكاملة
            </p>
            <h2 className="text-3xl sm:text-5xl font-black text-[#070708] leading-[1.15]">
              منظومة هندسية وتسويقية متكاملة تحت سقف واحد
            </h2>
          </div>
          <Link
            href="/خدماتنا/"
            className="inline-flex items-center gap-2 self-start lg:self-auto text-sm font-extrabold text-[#070708] hover:text-[#e11d35] border-b-2 border-[#070708] hover:border-[#e11d35] pb-1 transition-colors"
          >
            استعراض كل الخدمات بالتفصيل
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        {/* Asymmetric Interactive Split Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 items-start">
          {/* Numbered Editorial Index */}
          <div className="lg:col-span-5 divide-y divide-black/10 border-b border-black/10">
            {KAYAN_SERVICES.map((srv, idx) => {
              const isActive = srv.id === selectedId;
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => handleSelectService(srv.id)}
                  onMouseEnter={() => setSelectedId(srv.id)}
                  className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-right relative group cursor-pointer transition-colors"
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-service-rail"
                      className="absolute right-0 top-2 bottom-2 w-[3px] bg-[#e11d35] rounded-full"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    />
                  )}
                  <div className="flex items-center gap-4 pr-4">
                      <span
                        className={`font-mono text-xs font-bold transition-colors ${
                          isActive ? "text-[#b51226]" : "text-zinc-600"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p
                          className={`text-lg sm:text-xl font-extrabold transition-colors ${
                            isActive
                              ? "text-[#070708]"
                              : "text-zinc-600 group-hover:text-[#070708]"
                          }`}
                        >
                          {srv.title}
                        </p>
                        <p className="text-xs font-semibold text-zinc-600 mt-0.5">
                          {srv.enTag}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {srv.badge && (
                        <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-[#e11d35]/10 text-[#b51226] text-[10px] font-bold">
                          {srv.badge}
                        </span>
                      )}
                    <ArrowLeft
                      className={`w-4 h-4 transition-all ${
                        isActive
                          ? "text-[#e11d35] -translate-x-1"
                          : "text-zinc-300 group-hover:text-[#070708]"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sticky Dark Showcase Stage */}
          <div ref={panelRef} className="lg:col-span-7 lg:sticky lg:top-32 scroll-mt-24">
            <div className="bg-[#070708] bg-fine-noise text-white rounded-2xl p-7 sm:p-10 border border-white/10 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.45)] overflow-hidden relative min-h-[470px] flex flex-col justify-between">
              <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#e11d35]/18 blur-[100px] pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex flex-col h-full justify-between gap-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-[#e11d35] text-white flex items-center justify-center shadow-lg shadow-[#e11d35]/30">
                        <Icon className="w-7 h-7" />
                      </div>
                      <span className="text-xs font-bold text-zinc-300 border border-white/15 px-3.5 py-1.5 rounded-full">
                        {current.enTag}
                      </span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-black mb-4">
                      {current.title}
                    </h3>
                    <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-xl">
                      {current.fullDesc}
                    </p>

                    {/* Deliverables */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7">
                      {current.features.map((f) => (
                        <div
                          key={f}
                          className="flex items-start gap-2.5 text-sm text-zinc-200 bg-white/[0.04] border border-white/8 rounded-xl p-3.5"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#e11d35] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Stage Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href={current.href}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#070708] hover:bg-zinc-200 font-extrabold text-sm transition-colors"
                    >
                      صفحة الخدمة الكاملة
                      <ArrowLeft className="w-4 h-4" />
                    </Link>
                    <a
                      href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                        `مرحباً كيان ميديا، أرغب في الاستفسار وعرض سعر لخدمة: ${current.title}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white font-bold text-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      اسأل عن هذه الخدمة
                    </a>
                    <a
                      href={`tel:${KAYAN_BRAND.phone}`}
                      className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl border border-white/15 hover:border-white/40 text-zinc-200 font-semibold text-sm transition-colors"
                    >
                      <Phone className="w-4 h-4 text-[#e11d35]" />
                      اتصال
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
