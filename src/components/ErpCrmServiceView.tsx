import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  Boxes,
  CheckCircle2,
  Database,
  Globe,
  Headphones,
  Layers,
  Lock,
  MessageCircle,
  Plug,
  Receipt,
  ShieldCheck,
  ShoppingBag,
  Users,
} from "lucide-react";
import { KAYAN_BRAND } from "@/data/kayan-data";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import ServicesFaqAccordion, { FaqEntry } from "@/components/ServicesFaqAccordion";
import ServiceProjectsShowcase from "@/components/ServiceProjectsShowcase";

// New page per the approved plan (section 9) — built in Kayan's voice from verified data only
const ERP_MODULES = [
  {
    icon: BarChart3,
    title: "المبيعات",
    desc: "متابعة العملاء المحتملين والصفقات وعروض الأسعار حتى إتمام البيع، مع تقارير مبيعات لحظية توضح الأداء.",
  },
  {
    icon: Boxes,
    title: "المخزون",
    desc: "إدارة الأصناف والكميات وحركة الوارد والصادر وتنبيهات النقص، لتفادي نفاد المنتجات أو تكدسها.",
  },
  {
    icon: Receipt,
    title: "الفواتير",
    desc: "إصدار الفواتير الإلكترونية ومتابعة المدفوعات والمستحقات، وربطها بحالة كل طلب أو عميل.",
  },
  {
    icon: Users,
    title: "الموارد البشرية",
    desc: "بيانات الموظفين والحضور والإجازات والصلاحيات، ضمن منظومة واحدة تحفظ تنظيم العمل الداخلي.",
  },
  {
    icon: Headphones,
    title: "خدمة العملاء (CRM)",
    desc: "سجل كامل لكل عميل ومحادثاته وطلباته ومتابعاته، ليصل فريقك إلى السياق الكامل قبل الرد.",
  },
];

// Verified deliverables from src/data/kayan-data.ts
const ERP_DELIVERABLES = [
  {
    icon: Users,
    title: "نظام CRM لمتابعة العملاء",
    desc: "نظام CRM لمتابعة العملاء والصفقات ومتابعة كل عميل من أول تواصل حتى إتمام البيع.",
  },
  {
    icon: Database,
    title: "تخصيص كامل للأنظمة",
    desc: "تخصيص أنظمة ERP ومخزون وفواتير بما يناسب طبيعة نشاطك وحجم شركتك، لا قالب جاهز مفروض عليك.",
  },
  {
    icon: Lock,
    title: "صلاحيات متعددة وتقارير لحظية",
    desc: "صلاحيات متعددة لكل دور وظيفي، وتقارير تنفيذية لحظية تساعد الإدارة على اتخاذ قرارات مبنية على أرقام.",
  },
  {
    icon: Plug,
    title: "ربط مع موقعك ومتجرك وواتساب",
    desc: "ربط النظام مع الموقع الإلكتروني والمتجر الإلكتروني وواتساب الأعمال، ليتدفق العمل بين الأنظمة دون إدخال مكرر.",
  },
];

// Integration band per plan
const ERP_INTEGRATIONS = [
  {
    icon: Globe,
    title: "الموقع الإلكتروني",
    desc: "استقبال طلبات ورسائل الموقع مباشرة داخل النظام مع بيانات العميل كاملة.",
  },
  {
    icon: ShoppingBag,
    title: "المتجر الإلكتروني",
    desc: "مزامنة الطلبات والمنتجات والمخزون بين المتجر والنظام لتقليل الأخطاء اليدوية.",
  },
  {
    icon: MessageCircle,
    title: "واتساب الأعمال",
    desc: "ربط واتساب الأعمال لمتابعة العملاء وتحديثات الطلبات والإشعارات من داخل النظام.",
  },
];

// Benefits band per plan
const ERP_BENEFITS = [
  {
    icon: Layers,
    title: "منصة واحدة واضحة",
    desc: "تربط المبيعات والمحاسبة والموارد البشرية وخدمة العملاء في منصة واحدة بدلاً من ملفات وأدوات متفرقة.",
  },
  {
    icon: BarChart3,
    title: "قرارات مبنية على أرقام",
    desc: "تقارير تنفيذية لحظية تعرض الأداء والمخزون والتحصيلات لتمنح الإدارة صورة واضحة قبل اتخاذ القرار.",
  },
  {
    icon: ShieldCheck,
    title: "صلاحيات محكمة",
    desc: "تحديد صلاحيات كل مستخدم حسب دوره الوظيفي لحماية بيانات العملاء والبيانات المالية.",
  },
  {
    icon: Database,
    title: "تخصيص بحسب نشاطك",
    desc: "نظام مخصص ينمو مع أعمالك، قابل للتوسع وإضافة الوحدات والميزات حسب احتياجك.",
  },
];

export const ERP_FAQS: FaqEntry[] = [
  {
    q: "ما الفرق بين نظام ERP ونظام CRM؟",
    a: "نظام CRM يركز على إدارة العملاء والمبيعات والمتابعات وخدمة العملاء، بينما نظام ERP يربط قطاعات الشركة كاملة مثل المبيعات والمخزون والفواتير والموارد البشرية في منصة واحدة. ونحن نوفر النظامين بما يتناسب مع حجم نشاطك.",
  },
  {
    q: "هل يمكن تخصيص النظام حسب طبيعة شركتي؟",
    a: "نعم، النظام مخصص بالكامل لطبيعة نشاطك؛ نحدد الوحدات والمجالات المطلوبة مثل المبيعات والمخزون والفواتير والموارد البشرية وخدمة العملاء، ونضيف المزيد حسب احتياجك.",
  },
  {
    q: "هل يربط النظام مع الموقع الإلكتروني والمتجر وواتساب؟",
    a: "نعم، نربط النظام مع الموقع الإلكتروني والمتجر الإلكتروني وواتساب الأعمال، مع صلاحيات متعددة وتقارير تنفيذية لحظية.",
  },
  {
    q: "كم تستغرق مدة تنفيذ نظام ERP أو CRM؟",
    a: "تُحدد مدة تنفيذ الأنظمة المخصصة في عرض السعر حسب حجم المشروع والوحدات والمميزات المطلوبة، بعد مراجعة متطلبات عملك وتحديد نطاق العمل.",
  },
];

const RELATED_SERVICES = [
  { title: "برمجة تطبيقات الموبايل", href: "/برمجة-التطبيقات/", note: "تطبيقات مرتبطة بأنظمتك" },
  { title: "تصميم وتطوير المواقع", href: "/تصميم-مواقع-أنترنت/", note: "موقع مؤسسي متكامل" },
  { title: "المتاجر الإلكترونية", href: "/المتاجر-الالكترونيه/", note: "متجر متكامل مع المخزون" },
  { title: "طلب عرض سعر", href: "/طلب-عرض-سعر/", note: "حدّد متطلبات نظامك" },
];

export default function ErpCrmServiceView() {
  return (
    <>
      {/* 1. Intro Narrative + Modules Summary Card */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              أنظمة ERP و CRM
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-[1.28]">
              أنظمة تشغيل داخلية تربط مبيعاتك ومخزونك وعملاءك في منصة واحدة
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              نوفر أنظمة تشغيل داخلية للشركات والمؤسسات تربط المبيعات والمحاسبة والموارد البشرية
              وخدمة العملاء في منصة واحدة واضحة ترفع الكفاءة وتمنع هدر الوقت، بدلاً من ملفات
              وجداول وأدوات متفرقة.
            </p>
            <p className="text-sm sm:text-base text-[#070708] font-semibold leading-[1.9]">
              نظام مخصص بحسب طبيعة نشاطك، بصلاحيات متعددة لكل دور وظيفي وتقارير تنفيذية لحظية،
              مربوط بموقعك ومتجرك وواتساب الأعمال.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                  "مرحباً كيان ميديا، أرغب في طلب استشارة حول نظام ERP أو CRM لشركتي."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white text-sm font-bold transition-colors min-h-[44px]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>اطلب استشارة أنظمة</span>
              </a>
              <Link
                href="/طلب-عرض-سعر/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#070708] hover:bg-[#e11d35] text-white text-sm font-bold transition-colors min-h-[44px]"
              >
                <span>اطلب عرض سعر مخصص</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Modules Summary Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#070708] text-white p-6 sm:p-8 border border-white/10 shadow-xl space-y-5">
              <div className="space-y-1 border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff8a98]">
                  <Database className="w-3.5 h-3.5 text-[#e11d35]" />
                  وحدات النظام
                </span>
                <h3 className="text-xl font-black text-white">كل أقسام شركتك في مكان واحد</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "المبيعات ومتابعة العملاء والصفقات",
                  "المخزون والأصناف وحركة الوارد والصادر",
                  "الفواتير والمدفوعات والمستحقات",
                  "الموارد البشرية والحضور والصلاحيات",
                  "خدمة العملاء (CRM) وسجل المتابعات",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.05] border border-white/10"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#e11d35] shrink-0 mt-0.5" />
                    <span className="text-sm font-bold text-white leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-zinc-300 leading-relaxed pt-1 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#e11d35] shrink-0 mt-0.5" />
                <span>صلاحيات متعددة لكل دور وظيفي وتقارير تنفيذية لحظية.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Deliverables (Porcelain Band) */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              ماذا ستحصل عليه؟
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              ماذا ستحصل عليه في نظام ERP / CRM؟
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
              نظام مخصص يجمع بيانات شركتك في مكان واحد، ويربط العملاء والمخزون والفواتير والفرق
              الداخلية ببعضها.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ERP_DELIVERABLES.map((feat) => {
              const Icon = feat.icon;
              return (
                <article
                  key={feat.title}
                  className="p-6 sm:p-7 rounded-3xl bg-white border border-black/10 space-y-3.5"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-11 h-11 rounded-xl bg-[#070708] text-white flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#070708]">
                      {feat.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">{feat.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Modules (Dark Band) */}
      <section className="py-14 sm:py-20 bg-[#070708] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#e11d35]" />
              وحدات النظام
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              وحدات نظام ERP و CRM
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-[1.85]">
              اختر الوحدات التي يحتاجها نشاطك، ونجهز لك نظاماً مخصصاً ينمو مع أعمالك.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {ERP_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <article
                  key={mod.title}
                  className="p-6 rounded-2xl bg-[#111116] border border-white/10 hover:border-[#e11d35]/60 transition-all space-y-3"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#e11d35]/15 text-[#ff8a98] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-white">{mod.title}</h3>
                  <p className="text-sm text-zinc-300 leading-[1.85]">{mod.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Integration + Benefits (Porcelain Band) */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="space-y-8">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#b51226]" />
                التكامل مع أنظمتك
              </p>
              <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
                الربط مع الموقع والمتجر وواتساب
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {ERP_INTEGRATIONS.map((intg) => {
                const Icon = intg.icon;
                return (
                  <article
                    key={intg.title}
                    className="p-6 rounded-2xl bg-white border border-black/10 space-y-3"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#070708] text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#070708]">
                      {intg.title}
                    </h3>
                    <p className="text-sm text-zinc-700 leading-[1.85]">{intg.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="space-y-8">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#b51226]" />
                لماذا نظام كيان ميديا؟
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#070708] leading-tight">
                مزايا أنظمة ERP و CRM مع كيان ميديا
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ERP_BENEFITS.map((ben) => {
                const Icon = ben.icon;
                return (
                  <article
                    key={ben.title}
                    className="p-6 rounded-2xl bg-white border border-black/10 space-y-3"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#b51226] text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-base font-extrabold text-[#070708]">{ben.title}</h3>
                    <p className="text-sm text-zinc-700 leading-[1.85]">{ben.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ServiceProjectsShowcase
        service="erp-crm"
        title="منصات وحلول تشغيل من أعمالنا"
        description="نماذج من منصات الحجز والبيع وإدارة الكتالوج التي بناها فريق كيان — نفس منهجية التكامل والربط التي نطبقها في أنظمة ERP وCRM."
      />

      {/* 5. FAQs (All in SSR HTML) */}
      <section className="py-14 sm:py-16 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-2">
                <span className="w-8 h-[2px] bg-[#b51226]" />
                إجابات واضحة
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#070708]">
                أسئلة شائعة حول أنظمة ERP و CRM
              </h2>
            </div>
            <Link
              href="/الأسئلة-الشائعة/"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#070708] hover:text-[#b51226] min-h-[44px] py-2"
            >
              <span>كل الأسئلة الشائعة</span>
              <ArrowLeft className="w-4 h-4 text-[#e11d35]" />
            </Link>
          </div>
          <ServicesFaqAccordion items={ERP_FAQS} />
        </div>
      </section>

      {/* 6. Related Canonical Internal Links */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="text-xl sm:text-2xl font-black text-[#070708]">خدمات وروابط مرتبطة</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RELATED_SERVICES.map((rl) => (
              <Link
                key={rl.href}
                href={rl.href}
                className="group p-5 rounded-2xl bg-[#f6f6f8] hover:bg-[#070708] border border-black/10 hover:border-[#070708] transition-all flex flex-col justify-between gap-2 min-h-[104px]"
              >
                <div>
                  <p className="font-extrabold text-sm text-[#070708] group-hover:text-white transition-colors">
                    {rl.title}
                  </p>
                  <p className="text-xs text-zinc-600 group-hover:text-zinc-300 mt-1 transition-colors">
                    {rl.note}
                  </p>
                </div>
                <ArrowLeft className="w-4 h-4 text-[#e11d35] self-end group-hover:-translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
