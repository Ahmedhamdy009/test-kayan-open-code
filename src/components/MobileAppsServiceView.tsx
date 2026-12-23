import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  Bell,
  Building2,
  CalendarClock,
  CheckCircle2,
  Code2,
  Film,
  Gauge,
  GraduationCap,
  HeartPulse,
  LayoutDashboard,
  Plug,
  Rocket,
  ShieldCheck,
  Smartphone,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import { KAYAN_BRAND } from "@/data/kayan-data";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import ServicesFaqAccordion, { FaqEntry } from "@/components/ServicesFaqAccordion";
import ServiceProjectsShowcase from "@/components/ServiceProjectsShowcase";

// Verbatim app types from the archived kayanmedia.com/برمجة-التطبيقات/ page
const APP_TYPES = [
  {
    icon: ShoppingBag,
    title: "تطبيقات التجارة الإلكترونية",
    desc: "نوفر تطبيقات متكاملة للمتاجر الإلكترونية تدعم إدارة المنتجات، عمليات الدفع، وتتبع الطلبات، مما يعزز تجربة المستخدم ويوسع قاعدة العملاء.",
  },
  {
    icon: Building2,
    title: "تطبيقات الشركات",
    desc: "نصمم تطبيقات مخصصة للشركات تسهل إدارة الموارد، الموظفين، والعمليات الداخلية، مع واجهات مستخدم بديهية وتقارير دقيقة لتعزيز الكفاءة.",
  },
  {
    icon: Film,
    title: "تطبيقات الترفيه",
    desc: "نطور تطبيقات للترفيه تشمل بث الفيديو، الصوت، الألعاب، والمحتوى التفاعلي، لتوفير تجربة ممتعة وذات جودة عالية للمستخدمين.",
  },
  {
    icon: GraduationCap,
    title: "تطبيقات التعليم",
    desc: "نصمم تطبيقات تعليمية تدعم التعلم الإلكتروني، إدارة المناهج، تتبع أداء الطلاب، والتفاعل الفوري بين المعلمين والمتعلمين.",
  },
  {
    icon: HeartPulse,
    title: "تطبيقات الصحة واللياقة",
    desc: "نبرمج تطبيقات تركز على تتبع النشاط البدني، مراقبة الصحة العامة، إدارة المواعيد الطبية، وتقديم النصائح الصحية الشخصية.",
  },
  {
    icon: CalendarClock,
    title: "تطبيقات الخدمات اليومية",
    desc: "نوفر تطبيقات تلبي احتياجات الحياة اليومية مثل حجز المواعيد، التنقل، التسوق السريع، وتقديم الإشعارات الفورية لتحسين تجربة المستخدم.",
  },
];

const APP_FIELDS = [
  "التجارة الإلكترونية",
  "التعليم",
  "الترفيه",
  "الصحة واللياقة",
  "الشركات والمؤسسات",
  "الخدمات العامة",
];

// Verified deliverables from src/data/kayan-data.ts
const APP_DELIVERABLES = [
  {
    icon: Smartphone,
    title: "تطبيقات لكل الاحتياجات",
    desc: "تطبيقات متاجر وخدمات وحجوزات وتوصيل، لنظامي أندرويد وآيفون بتجربة مستخدم عصرية ومتكاملة.",
  },
  {
    icon: LayoutDashboard,
    title: "لوحة تحكم شاملة",
    desc: "لوحة تحكم شاملة لإدارة الطلبات والمستخدمين والمحتوى، تمنحك سيطرة كاملة على التطبيق من مكان واحد.",
  },
  {
    icon: Bell,
    title: "إشعارات وتتبع لحظي",
    desc: "إشعارات فورية وتتبع لحظي وخرائط تفاعلية داخل التطبيق لتحسين تجربة المستخدمين وزيادة التفاعل.",
  },
  {
    icon: Rocket,
    title: "نشر رسمي على المتاجر",
    desc: "نشر رسمي للتطبيق على Google Play وApp Store مع الدعم الفني والمتابعة بعد الإطلاق.",
  },
];

// Verbatim implementation phases from the archived page
const APP_JOURNEY = [
  {
    icon: Code2,
    step: "01",
    title: "التخطيط والتصميم",
    desc: "وضع تصور شامل للتطبيق وتجربة المستخدم وتحديد الميزات المطلوبة بما يتوافق مع هوية عملك.",
  },
  {
    icon: Wrench,
    step: "02",
    title: "التطوير والبرمجة",
    desc: "بناء التطبيق باستخدام أحدث لغات البرمجة والتقنيات لضمان أداء سريع واستجابة ممتازة.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "الاختبار والإطلاق",
    desc: "ضمان عمل التطبيق بسلاسة وخلوه من الأخطاء، ثم الإطلاق والنشر على المتاجر الرسمية.",
  },
  {
    icon: ShieldCheck,
    step: "04",
    title: "الصيانة والتحديثات",
    desc: "صيانة دورية وتحديثات مستمرة لضمان استمرار عمل التطبيق بشكل فعّال مع مرور الوقت.",
  },
];

// Verbatim advantages from the archived page
const APP_ADVANTAGES = [
  {
    icon: Smartphone,
    title: "تصميم مخصص",
    desc: "تصميمات تطبيقات مبتكرة ومخصصة تتوافق مع هوية عملك وتضمن تجربة مستخدم فريدة تلبي احتياجات عملائك بدقة.",
  },
  {
    icon: Gauge,
    title: "أداء عالي",
    desc: "تطبيقات سريعة الاستجابة ذات أداء ممتاز وقادرة على التعامل مع أعداد كبيرة من المستخدمين دون التأثير على كفاءتها.",
  },
  {
    icon: Plug,
    title: "تكامل سلس",
    desc: "تكامل التطبيقات مع الأنظمة الأخرى بسهولة مثل قواعد البيانات وواجهات برمجة التطبيقات (APIs) لتعزيز كفاءة التشغيل.",
  },
  {
    icon: BarChart3,
    title: "دعم مستمر",
    desc: "دعم فني شامل لضمان استمرارية عمل التطبيق، يشمل تحديثات دورية وصيانة احترافية للحفاظ على الأداء الأمثل.",
  },
];

export const APP_FAQS: FaqEntry[] = [
  {
    q: "ما هي برمجة التطبيقات وماذا تشمل؟",
    a: "عملية تصميم وتطوير تطبيقات مخصصة تعمل على الهواتف الذكية والأجهزة اللوحية، وتشمل التخطيط والتصميم، التطوير والبرمجة، الاختبار والإطلاق، ثم الصيانة والتحديثات.",
  },
  {
    q: "هل يشمل التطبيق لوحة تحكم ونظام إشعارات؟",
    a: "نعم، يشمل التطبيق واجهة العميل ولوحة الإدارة الكاملة ونظام الإشعارات الفورية والمدفوعات الإلكترونية، مع الدعم والنشر على المتاجر الرسمية Google Play وApp Store.",
  },
  {
    q: "ما أنواع التطبيقات التي تنفذونها؟",
    a: "ننفذ تطبيقات التجارة الإلكترونية، وتطبيقات الشركات، وتطبيقات الترفيه، والتعليم، والصحة واللياقة، وتطبيقات الخدمات اليومية مثل الحجز والتوصيل والتسوق السريع.",
  },
  {
    q: "كم تستغرق مدة تنفيذ التطبيق؟",
    a: "تُحدد مدة تنفيذ التطبيقات والأنظمة المخصصة في عرض السعر حسب حجم المشروع والمميزات المطلوبة، بعد مراجعة متطلبات التطبيق وتحديد نطاق العمل.",
  },
];

const RELATED_SERVICES = [
  { title: "تصميم وتطوير المواقع", href: "/تصميم-مواقع-أنترنت/", note: "موقع سريع ومتوافق مع الهوية" },
  { title: "المتاجر الإلكترونية", href: "/المتاجر-الالكترونيه/", note: "متاجر مربوطة بالدفع والشحن" },
  { title: "أنظمة ERP و CRM", href: "/أنظمة-erp-و-crm/", note: "أنظمة إدارة داخلية للشركات" },
  { title: "سابقة الأعمال", href: "/سابقة-الاعمال/", note: "استعرض مشاريعنا الحقيقية" },
];

export default function MobileAppsServiceView() {
  return (
    <>
      {/* 1. Intro Narrative + What Is App Development Card */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              برمجة التطبيقات
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-[1.28]">
              حلول مبتكرة تلبي احتياجاتك الرقمية وتحوّل فكرتك إلى تطبيق ملموس
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              في عالم التكنولوجيا المتسارع، أصبحت برمجة التطبيقات أداة أساسية لتحقيق النجاح لأي مشروع
              رقمي أو تجاري. سواء كنت تدير شركة صغيرة، متجراً إلكترونياً، أو حتى فكرة مبتكرة ترغب في
              تحويلها إلى تطبيق ملموس، فإن خدماتنا في برمجة التطبيقات توفر لك الحلول المتطورة التي
              تحتاجها.
            </p>
            <p className="text-sm sm:text-base text-[#070708] font-semibold leading-[1.9]">
              نحوّل فكرتك إلى تطبيق جوال عملي ومستقر يشمل واجهة العميل ولوحة الإدارة الكاملة ونظام
              الإشعارات الفورية والمدفوعات الإلكترونية، مع الدعم والنشر على المتاجر الرسمية.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                  "مرحباً كيان ميديا، أرغب في طلب برمجة تطبيق موبايل."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white text-sm font-bold transition-colors min-h-[44px]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>اطلب تطبيقك الآن</span>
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

          {/* What Is App Programming Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#070708] text-white p-6 sm:p-8 border border-white/10 shadow-xl space-y-5">
              <div className="space-y-1 border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff8a98]">
                  <Smartphone className="w-3.5 h-3.5 text-[#e11d35]" />
                  ما هي برمجة التطبيقات؟
                </span>
                <h3 className="text-xl font-black text-white">من الفكرة إلى الإطلاق</h3>
              </div>
              <p className="text-sm sm:text-[15px] text-zinc-200 leading-[1.95]">
                تشير برمجة التطبيقات إلى عملية تصميم وتطوير تطبيقات مخصصة تعمل على الهواتف الذكية،
                الأجهزة اللوحية، أو أجهزة الكمبيوتر، وتشمل:
              </p>
              <ul className="space-y-3">
                {[
                  "التخطيط والتصميم وتصور تجربة المستخدم",
                  "التطوير والبرمجة بأحدث التقنيات",
                  "الاختبار والإطلاق وضمان الخلو من الأخطاء",
                  "الصيانة والتحديثات المستمرة",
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
                <span>تطبيق مخصص لهوية عملك، بأداء عالٍ وتكامل سلس مع أنظمتك الحالية.</span>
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
              ماذا ستحصل عليه في خدمة برمجة التطبيقات؟
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
              تطبيق جوال متكامل بواجهة عصرية ولوحة تحكم كاملة، مع نظام إشعارات ومدفوعات إلكترونية
              ونشر رسمي على المتاجر.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {APP_DELIVERABLES.map((feat) => {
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

      {/* 3. App Types + Fields (Dark Band) */}
      <section className="py-14 sm:py-20 bg-[#070708] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#e11d35]" />
              أنواع التطبيقات
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              أنواع التطبيقات التي ننفذها
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-[1.85]">
              نمتد في برمجة التطبيقات لتشمل مختلف المجالات والصناعات، مع حلول مبتكرة تناسب احتياجات
              العملاء وتعزز تواجدهم الرقمي.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {APP_TYPES.map((type) => {
              const Icon = type.icon;
              return (
                <article
                  key={type.title}
                  className="p-6 rounded-2xl bg-[#111116] border border-white/10 hover:border-[#e11d35]/60 transition-all space-y-3"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#e11d35]/15 text-[#ff8a98] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                    {type.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-[1.85]">{type.desc}</p>
                </article>
              );
            })}
          </div>

          <div className="rounded-3xl bg-[#111116] border border-white/10 p-6 sm:p-8 space-y-4">
            <h3 className="text-lg sm:text-xl font-black text-white">مجالات تطبيق خدماتنا</h3>
            <div className="flex flex-wrap gap-2.5">
              {APP_FIELDS.map((field) => (
                <span
                  key={field}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/10 text-xs sm:text-sm font-bold text-white"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#e11d35]" />
                  {field}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Implementation Journey (Porcelain Band) */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              رحلة التنفيذ
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              كيف ننفذ تطبيقك من الفكرة إلى المتاجر؟
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {APP_JOURNEY.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.step}
                  className="p-6 rounded-2xl bg-white border border-black/10 space-y-3 relative overflow-hidden"
                >
                  <span className="absolute top-4 left-4 text-3xl font-black text-black/5" dir="ltr">
                    {step.step}
                  </span>
                  <span className="w-10 h-10 rounded-xl bg-[#b51226] text-white flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#070708]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-zinc-700 leading-[1.85]">{step.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Advantages (Dark Band) */}
      <section className="py-14 sm:py-20 bg-[#0b0b0f] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#e11d35]" />
              لماذا كيان ميديا؟
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              مميزات برمجة التطبيقات مع كيان ميديا
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-[1.85]">
              نؤمن بأن برمجة التطبيقات ليست مجرد عملية تقنية، بل فن يجمع بين الإبداع والاحترافية
              لتقديم حلول تلبي توقعات عملائنا وأكثر.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {APP_ADVANTAGES.map((adv) => {
              const Icon = adv.icon;
              return (
                <article
                  key={adv.title}
                  className="p-6 rounded-2xl bg-[#111116] border border-white/10 hover:border-[#e11d35]/60 transition-all space-y-3"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#e11d35]/15 text-[#ff8a98] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-white">{adv.title}</h3>
                  <p className="text-sm text-zinc-300 leading-[1.85]">{adv.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceProjectsShowcase
        service="mobile-apps"
        title="تطبيقات ومنصات رقمية نفذناها"
        description="نماذج حقيقية من مواقع ومنصات وتطبيقات قامت كيان ميديا ببنائها لعملائها في مصر والسعودية."
      />

      {/* 6. FAQs (All in SSR HTML) */}
      <section className="py-14 sm:py-16 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-2">
                <span className="w-8 h-[2px] bg-[#b51226]" />
                إجابات واضحة
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#070708]">
                أسئلة شائعة حول برمجة التطبيقات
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
          <ServicesFaqAccordion items={APP_FAQS} />
        </div>
      </section>

      {/* 7. Related Canonical Internal Links */}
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
