"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Server,
  ShieldCheck,
  DatabaseBackup,
  Globe,
  CreditCard,
  ArrowLeft,
  CheckCircle2,
  Cpu,
  Lock,
  Check,
  X,
} from "lucide-react";
import { KAYAN_BRAND, TECH_PARTNERS } from "@/data/kayan-data";
import { getImgDims } from "@/data/image-dims";
import { PaymentLogoMark } from "@/components/PaymentLogos";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const INFRA_PILLARS = [
  {
    icon: Server,
    title: "سيرفرات سريعة ومستقرة",
    metric: "تشغيل مستقر",
    metricLabel: "بنية استضافة",
    desc: "استضافة سحابية بموارد سريعة تضمن استقرار موقعك ومتجرك أمام الزيارات العالية.",
  },
  {
    icon: DatabaseBackup,
    title: "نسخ احتياطي دوري تلقائي",
    metric: "دوري",
    metricLabel: "حفظ تلقائي",
    desc: "حفظ دوري لقاعدة البيانات والملفات مع إمكانية الاستعادة عند أي طارئ.",
  },
  {
    icon: ShieldCheck,
    title: "حماية متقدمة وتشفير SSL",
    metric: "SSL",
    metricLabel: "تشفير كامل",
    desc: "جدار حماية نشط وتشفير كامل لبيانات عملائك ومعاملاتهم الإلكترونية.",
  },
  {
    icon: Globe,
    title: "نطاق رسمي وبريد مؤسسي",
    metric: "DNS",
    metricLabel: "إعداد كامل",
    desc: "حجز وإدارة النطاق وربطه ببريد رسمي باسم شركتك وضبط السجلات بالكامل.",
  },
];

const TECH_ROLES: Record<string, string> = {
  WordPress: "أنظمة إدارة المحتوى",
  cPanel: "لوحة التحكم بالسيرفر",
  Hostinger: "استضافة سحابية سريعة",
  Bluehost: "بنية استضافة موثوقة",
  GoDaddy: "إدارة النطاقات العالمية",
};

interface GatewayItem {
  id: string;
  name: string;
  market: string;
  group: "مصر" | "السعودية والخليج" | "تقسيط" | "دولي";
  type: string;
  methods: string[];
}

const GATEWAYS: GatewayItem[] = [
  {
    id: "paymob",
    name: "Paymob",
    market: "مصر",
    group: "مصر",
    type: "بطاقات • محافظ • تقسيط",
    methods: ["Visa", "Mastercard", "ميزة"],
  },
  {
    id: "myfatoorah",
    name: "MyFatoorah",
    market: "السعودية والخليج",
    group: "السعودية والخليج",
    type: "مدى • Apple Pay • بطاقات",
    methods: ["مدى", "Apple Pay", "KNET"],
  },
  {
    id: "stripe",
    name: "Stripe",
    market: "دولي",
    group: "دولي",
    type: "دفع عالمي واشتراكات",
    methods: ["Visa", "Apple Pay", "Google Pay"],
  },
  {
    id: "fawry",
    name: "Fawry",
    market: "مصر",
    group: "مصر",
    type: "كاش • فوري باي • بطاقات",
    methods: ["كود فوري", "فوري باي", "ميزة"],
  },
  {
    id: "tap",
    name: "Tap Payments",
    market: "الخليج",
    group: "السعودية والخليج",
    type: "بوابة موحدة للخليج",
    methods: ["مدى", "KNET", "Benefit"],
  },
  {
    id: "tabby",
    name: "Tabby",
    market: "السعودية والخليج",
    group: "تقسيط",
    type: "اشترِ الآن وادفع لاحقاً",
    methods: ["4 دفعات", "بدون فوائد"],
  },
  {
    id: "tamara",
    name: "Tamara",
    market: "السعودية والخليج",
    group: "تقسيط",
    type: "تقسيط مرن بدون فوائد",
    methods: ["3–4 دفعات", "Apple Pay"],
  },
  {
    id: "hyperpay",
    name: "HyperPay",
    market: "الشرق الأوسط",
    group: "دولي",
    type: "حلول دفع مؤسسية كبرى",
    methods: ["مدى", "STC Pay", "Visa"],
  },
];

const COMPARE_ROWS = [
  { title: "تصميم مخصص لهوية الشركة وليس قالباً جاهزاً مكرراً", kayan: true, template: false },
  { title: "الحفاظ الكامل على روابط وأرشفة الموقع القديم", kayan: true, template: false },
  { title: "أداة عرض سعر فورية ونموذج تواصل وواتساب وهاتف واضح", kayan: true, template: false },
  { title: "بنية برمجية نظيفة قابلة للتوسع والتطوير", kayan: true, template: false },
  { title: "دعم فني مستمر وخبرة فعلية منذ عام 2008", kayan: true, template: false },
];

const GW_TABS = ["الكل", "مصر", "السعودية والخليج", "تقسيط", "دولي"] as const;

export default function InfrastructureSectionV4() {
  const [gwTab, setGwTab] = useState<(typeof GW_TABS)[number]>("الكل");
  const visibleGateways =
    gwTab === "الكل" ? GATEWAYS : GATEWAYS.filter((g) => g.group === gwTab);

  return (
    <section
      id="infrastructure"
      className="py-14 sm:py-16 bg-[#070708] bg-fine-noise text-white border-y border-white/10 relative overflow-hidden"
    >
      <div className="absolute -top-32 right-1/4 w-[480px] h-[480px] rounded-full bg-[#e11d35]/10 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 space-y-8">
        {/* Header (clean, honest, zero fake telemetry!) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold text-[#ff6b7d] flex items-center gap-2 mb-3">
              <Cpu className="w-4 h-4 text-[#e11d35]" />
              البنية التحتية والاستضافة وبوابات الدفع
            </p>
            <h2 className="text-3xl sm:text-5xl font-black leading-[1.15]">
              شراكات تقنية تحمي <span className="text-[#e11d35]">استقرار وأمان</span> موقعك
            </h2>
            <p className="text-zinc-300 mt-4 text-base sm:text-lg leading-relaxed">
              نوفر بنية استضافة سريعة وموثوقة مع ربط مباشر لأبرز بوابات الدفع والتقسيط في مصر
              والسعودية والأسواق العالمية.
            </p>
          </div>
          <Link
            href="/استضافة-مواقع-ودعم-فني/"
            className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-3 rounded-xl border border-white/20 hover:bg-white hover:text-[#070708] text-white font-bold text-sm transition-colors"
          >
            تفاصيل الاستضافة والدعم
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        {/* 1. Cloud & Hosting Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INFRA_PILLARS.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group rounded-2xl bg-[#111116] border border-white/10 hover:border-[#e11d35]/60 p-6 transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="w-11 h-11 rounded-xl bg-[#e11d35]/15 group-hover:bg-[#e11d35] text-[#ff6b7d] group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="text-left">
                      <p className="text-base font-black text-white leading-none">{p.metric}</p>
                      <p className="text-[10px] text-zinc-400 mt-1">{p.metricLabel}</p>
                    </div>
                  </div>
                  <h3 className="text-base font-extrabold text-white mb-1.5">{p.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{p.desc}</p>
                </div>
                <div className="h-[2px] w-10 bg-[#e11d35] group-hover:w-full transition-all duration-500 rounded-full" />
              </motion.div>
            );
          })}
        </div>

        {/* 2. Official Hosting & CMS Partners (Compact strip) */}
        <div className="space-y-3 marquee-pause">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <h3 className="text-base font-extrabold text-white">
              منصات الاستضافة وإدارة المواقع المعتمدة
            </h3>
            <span className="text-xs font-bold text-zinc-400">منصات معتمدة</span>
          </div>

          <div className="overflow-hidden py-1 marquee-fade">
            <div className="animate-marquee-slow items-center gap-3.5 px-2">
              {[...TECH_PARTNERS, ...TECH_PARTNERS, ...TECH_PARTNERS].map((tp, i) => (
                <div
                  key={`${tp.name}-${i}`}
                  aria-hidden={i >= TECH_PARTNERS.length ? true : undefined}
                  className="shrink-0 w-52 rounded-xl bg-gradient-to-br from-[#191922] to-[#111116] border border-white/12 hover:border-[#e11d35]/60 px-4 py-3 flex flex-col items-center justify-center gap-2 text-center transition-all"
                >
                  <div className="h-7 w-full flex items-center justify-center">
                    <img
                      src={tp.img}
                      width={getImgDims(tp.img).width}
                      height={getImgDims(tp.img).height}
                      alt={tp.name}
                      loading="lazy"
                      className="max-h-7 max-w-[140px] object-contain opacity-95"
                    />
                  </div>
                  <div className="pt-1.5 border-t border-white/10 w-full flex items-center justify-between text-[10px]">
                    <span className="font-bold text-zinc-300 truncate">
                      {TECH_ROLES[tp.name] || "شريك تقني"}
                    </span>
                    <span className="text-[#ff8a98] font-bold shrink-0">متاح</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Disciplined Red/Black/White Payment Gateways (Compact crisp tiles) */}
        <div className="space-y-3.5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-white/10 pb-3">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-[#e11d35]/15 border border-[#e11d35]/30 flex items-center justify-center shrink-0">
                <CreditCard className="w-4 h-4 text-[#e11d35]" />
              </span>
              <div>
                <h3 className="text-base font-extrabold text-white">
                  بوابات الدفع الإلكتروني والتقسيط الجاهزة للربط
                </h3>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  تكامل مباشر ومختبر مع أشهر بوابات التحصيل في مصر والسعودية والعالم
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1 bg-white/[0.04] p-1 rounded-xl border border-white/10">
              {GW_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setGwTab(tab)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    gwTab === tab
                      ? "bg-[#e11d35] text-white"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {visibleGateways.map((gw) => (
              <div
                key={gw.id}
                className="group rounded-xl bg-white text-[#070708] border border-white/20 hover:border-[#e11d35] p-3.5 flex flex-col justify-between gap-2 transition-all hover:-translate-y-0.5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2 min-h-[26px]">
                  <PaymentLogoMark name={gw.name} size="sm" />
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#f6f6f8] border border-black/10 text-zinc-700 shrink-0 hidden sm:inline-block">
                    {gw.market}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-600 font-medium truncate">{gw.type}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-zinc-300">
            <span className="inline-flex items-center gap-2 font-semibold">
              <Lock className="w-4 h-4 text-[#e11d35]" />
              تشفير كامل للمعاملات وشهادات حماية SSL
            </span>
            <span className="inline-flex items-center gap-2 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-[#e11d35]" />
              اختبار عملي قبل الإطلاق لضمان نجاح عمليات الدفع
            </span>
          </div>
        </div>

        {/* 4. Honest Qualitative Comparison Matrix (replaces unverifiable fake rings!) */}
        <div className="rounded-2xl border border-white/12 bg-[#0d0d12] overflow-hidden">
          <div className="grid grid-cols-12 px-5 py-4 bg-white/[0.04] border-b border-white/10 text-xs font-extrabold">
            <div className="col-span-8 text-white">لماذا كيان ميديا بدلاً من القالب الجاهز؟</div>
            <div className="col-span-2 text-center text-[#ff8a98]">كيان ميديا</div>
            <div className="col-span-2 text-center text-zinc-400">القالب الجاهز</div>
          </div>
          {COMPARE_ROWS.map((row) => (
            <div
              key={row.title}
              className="grid grid-cols-12 px-5 py-3.5 border-b border-white/6 last:border-b-0 items-center text-xs sm:text-sm"
            >
              <div className="col-span-8 font-semibold text-zinc-200">{row.title}</div>
              <div className="col-span-2 flex justify-center">
                <span className="w-7 h-7 rounded-full bg-[#e11d35]/20 text-[#ff6b7d] flex items-center justify-center">
                  <Check className="w-4 h-4" />
                </span>
              </div>
              <div className="col-span-2 flex justify-center">
                <span className="w-7 h-7 rounded-full bg-white/5 text-zinc-600 flex items-center justify-center">
                  <X className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Bar */}
        <div className="rounded-2xl bg-[#111116] border border-white/12 p-6 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="text-lg sm:text-xl font-black text-white">
              تحتاج استضافة سريعة أو نقل موقعك أو ربط بوابات الدفع دون توقف؟
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              ننفذ الإعداد والربط والاختبار الكامل قبل التسليم مع دعم فني متواصل.
            </p>
          </div>
          <a
            href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
              "مرحباً كيان ميديا، أرغب في الاستفسار عن الاستضافة أو ربط بوابات الدفع لموقعي."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white font-bold text-sm inline-flex items-center gap-2 shrink-0 transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            اسأل مهندساً عبر واتساب
          </a>
        </div>
      </div>
    </section>
  );
}
