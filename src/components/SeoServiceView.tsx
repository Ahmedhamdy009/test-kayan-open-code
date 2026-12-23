import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FileSearch,
  FileText,
  Gauge,
  KeyRound,
  Link2,
  MapPin,
  PenLine,
  Search,
  ShieldCheck,
  ShoppingCart,
  Target,
  Wrench,
} from "lucide-react";
import { KAYAN_BRAND } from "@/data/kayan-data";
import { getImgDims, getSrcSet } from "@/data/image-dims";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import ServicesFaqAccordion, { FaqEntry } from "@/components/ServicesFaqAccordion";

// Verbatim SEO types from the archived kayanmedia.com/تحسين-محركات-البحث-seo/ page
const SEO_TYPES = [
  {
    icon: Wrench,
    title: "تحسين محركات البحث التقنية (Technical SEO)",
    desc: "نحلل الموقع لتحسين أدائه التقني، بما يشمل سرعة التحميل، توافق الهاتف، وإزالة الأخطاء البرمجية، مما يعزز تجربة المستخدم ويدعم ترتيبه في نتائج البحث.",
  },
  {
    icon: MapPin,
    title: "تحسين محركات البحث المحلي (Local SEO)",
    desc: "نستهدف العملاء المحليين من خلال تحسين ظهور نشاطك التجاري على خرائط جوجل وملفات تعريف الأعمال، مما يساعدك على جذب الجمهور القريب وزيادة مبيعاتك.",
  },
  {
    icon: FileSearch,
    title: "تحسين محركات البحث على الصفحة (On-Page SEO)",
    desc: "نركز على تحسين عناصر الصفحة مثل العناوين، الكلمات المفتاحية، والروابط الداخلية لجعل محتوى الموقع متوافقاً مع معايير محركات البحث.",
  },
  {
    icon: Link2,
    title: "تحسين محركات البحث خارج الصفحة (Off-Page SEO)",
    desc: "نعمل على بناء روابط خلفية قوية من مصادر موثوقة لدعم مصداقية موقعك وتحسين ترتيبه في نتائج البحث بشكل مستدام.",
  },
  {
    icon: PenLine,
    title: "تحسين محركات البحث للمحتوى (Content SEO)",
    desc: "ننشئ محتوى متوافقاً مع معايير SEO باستخدام كلمات مفتاحية مستهدفة لضمان جذب الزوار وزيادة التفاعل مع موقعك.",
  },
  {
    icon: ShoppingCart,
    title: "تحسين محركات البحث للتجارة الإلكترونية (E-commerce SEO)",
    desc: "نركز على تحسين صفحات المنتجات في متجرك الإلكتروني لزيادة ظهورها في نتائج البحث، ما يسهم في زيادة المبيعات وتحسين تجربة العملاء.",
  },
];

// Verbatim application areas from the archived page
const SEO_FIELDS = [
  "المواقع الإلكترونية للشركات",
  "المتاجر الإلكترونية",
  "مواقع الخدمات المحلية",
  "المدونات والمواقع الإخبارية",
  "مواقع التعليم والتدريب",
  "مواقع العقارات والسياحة",
];

// Verified deliverables from src/data/kayan-data.ts
const SEO_DELIVERABLES = [
  {
    icon: ClipboardCheck,
    title: "تدقيق تقني كامل",
    desc: "تدقيق تقني كامل وإصلاح أخطاء الأرشفة وسرعة التحميل وتوافق الهاتف وبيانات المخطط المنظمة.",
  },
  {
    icon: KeyRound,
    title: "خطة كلمات بحثية",
    desc: "دراسة معمقة للكلمات البحثية ذات نية الشراء وبناء خطة كلمات ومحتوى شهري موجّه تناسب نشاطك وجمهورك.",
  },
  {
    icon: Gauge,
    title: "تحسين السرعة وتجربة الصفحة",
    desc: "تحسين السرعة وتجربة المستخدم وبيانات المخطط المنظمة لتسهيل فهم الموقع ورفع جودة الزيارة.",
  },
  {
    icon: BarChart3,
    title: "تقارير أداء شفافة",
    desc: "تقارير أداء شهرية شفافة توضح الترتيب والزيارات وخطة العمل القادمة، دون أي وعود مضمونة بالمرتبة الأولى.",
  },
];

// Methodology per the approved internal pages plan (audit, keywords, content, reports)
const SEO_STEPS = [
  {
    icon: ClipboardCheck,
    step: "01",
    title: "تدقيق الموقع",
    desc: "نحلل موقعك تقنياً ومحتوىً: سرعة التحميل، الأرشفة، الروابط الداخلية، وتجربة المستخدم على الهاتف والكمبيوتر.",
  },
  {
    icon: KeyRound,
    step: "02",
    title: "دراسة الكلمات والعملاء",
    desc: "نحدد الكلمات البحثية ذات نية الشراء المناسبة لنشاطك مع دراسة المنافسين في السوق المستهدف (مصر والسعودية والخليج).",
  },
  {
    icon: FileText,
    step: "03",
    title: "تحسين المحتوى والصفحات",
    desc: "نحسّن العناوين والوصف والروابط الداخلية والبيانات المنظمة، ونبني محتوى متوافقاً مع معايير محركات البحث.",
  },
  {
    icon: BarChart3,
    step: "04",
    title: "متابعة وتقارير شهرية",
    desc: "نتابع الأداء ونحدّث الاستراتيجية باستمرار بناءً على تغييرات السوق والخوارزميات ونرسل تقارير أداء واضحة.",
  },
];

// Real projects from the curated portfolio whose documented scope includes SEO
const SEO_PROJECTS = [
  {
    title: "شركة سنود الفندقية",
    domain: "snoodhotels.sa",
    market: "السعودية",
    image: "/images/projects/snoodhotels.webp",
    liveUrl: "https://www.snoodhotels.sa/",
    detailPath: "/سابقة أعمالنا/شـركة-سـنود-الفندقية/",
    scope: "منصة ضيافة وفنادق فاخرة + تهيئة SEO",
  },
  {
    title: "مؤسسة السلطان للخدمات",
    domain: "albusultan.com",
    market: "السعودية",
    image: "/images/wp/kayan-soltan-e53eff3d.webp",
    liveUrl: "https://albusultan.com/",
    detailPath: "/سابقة أعمالنا/تصميم-مواقع-انترنت-3/",
    scope: "موقع مؤسسي متكامل + سيو",
  },
  {
    title: "شركة الشمري للنقليات",
    domain: "alshammarinakl.com",
    market: "السعودية",
    image: "/images/wp/10-fca39ee7.webp",
    liveUrl: "https://alshammarinakl.com/",
    detailPath: "/سابقة أعمالنا/شركة-الشمري-للنقليات-2/",
    scope: "موقع نقليات وشحن + سيو محلي",
  },
];

// Verified SEO FAQs — no ranking guarantees, no invented numbers
export const SEO_FAQS: FaqEntry[] = [
  {
    q: "هل تضمنون ظهور الموقع في المرتبة الأولى على جوجل؟",
    a: "لا نقدّم وعوداً مضمونة بمرتبة محددة لأن نتائج البحث تتغير باستمرار، لكننا نلتزم بخطة عمل واضحة ومبنية على دراسة المنافسين وتقارير أداء شفافة توضح التقدم والخطوات القادمة.",
  },
  {
    q: "ما هي خدمات تحسين محركات البحث (SEO) التي تقدمونها؟",
    a: "نقدم تحسيناً تقنياً (Technical SEO)، وسيو محلياً (Local SEO)، وتحسيناً على الصفحة (On-Page SEO)، وسيو خارج الصفحة (Off-Page SEO)، وسيو المحتوى (Content SEO)، وسيو المتاجر الإلكترونية (E-commerce SEO).",
  },
  {
    q: "هل يشمل السيو تهيئة الموقع من ناحية السرعة والهاتف؟",
    a: "نعم، نحلل الموقع لتحسين أدائه التقني، بما يشمل سرعة التحميل، توافق الهاتف، وإزالة الأخطاء البرمجية، مما يعزز تجربة المستخدم ويدعم ترتيبه في نتائج البحث.",
  },
  {
    q: "ماذا يحدث لروابط وأرشفة موقعي القديم عند إعادة التصميم؟",
    a: "نحافظ على جميع أسماء وروابط الصفحات والمقالات وسابقة الأعمال القديمة حرفياً كما هي في جوجل، حتى لا تفقد أي ترتيب أو زيارات تراكمت على مدار السنوات.",
  },
];

const RELATED_SERVICES = [
  { title: "تصميم وتطوير المواقع", href: "/تصميم-مواقع-أنترنت/", note: "أساس تقني سليم يدعم الأرشفة" },
  { title: "المتاجر الإلكترونية", href: "/المتاجر-الالكترونيه/", note: "متاجر سريعة مربوطة بالدفع والشحن" },
  { title: "الاستضافة والدعم الفني", href: "/استضافة-مواقع-ودعم-فني/", note: "استقرار وحماية وسرعة تحميل" },
  { title: "سابقة الأعمال", href: "/سابقة-الاعمال/", note: "استعرض مشاريعنا الحقيقية" },
];

export default function SeoServiceView() {
  return (
    <>
      {/* 1. Intro Narrative + What Is SEO Card */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              خدمات تحسين محركات البحث (SEO)
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-[1.28]">
              حلول متكاملة لتحسين ظهور موقعك على محركات البحث وزيادة الزيارات المستهدفة
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              في عصر يعتمد فيه النجاح الرقمي على القدرة على جذب الانتباه والتميز في المنافسة، تأتي
              خدمات تحسين محركات البحث (SEO) كأحد أهم الأدوات لتحقيق النمو الرقمي والتوسع في السوق.
              نحن في كيان ميديا نقدم حلولاً متكاملة ومتخصصة لتحسين ظهور مواقع الويب على محركات البحث.
            </p>
            <p className="text-sm sm:text-base text-[#070708] font-semibold leading-[1.9]">
              نعمل بمنهجية واضحة: تدقيق تقني، خطة كلمات بحثية، تحسين المحتوى والصفحات، ثم تقارير
              أداء شهرية شفافة — بدون وعود مضمونة بمرتبة محددة.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                  "مرحباً كيان ميديا، أرغب في طلب تحليل مجاني لموقعي وتحسين محركات البحث."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white text-sm font-bold transition-colors min-h-[44px]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>اطلب تحليل موقعك مجاناً</span>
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

          {/* What Is SEO Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#070708] text-white p-6 sm:p-8 border border-white/10 shadow-xl space-y-5">
              <div className="space-y-1 border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff8a98]">
                  <Search className="w-3.5 h-3.5 text-[#e11d35]" />
                  ما هي خدمات تحسين محركات البحث؟
                </span>
                <h3 className="text-xl font-black text-white">SEO باختصار</h3>
              </div>
              <p className="text-sm sm:text-[15px] text-zinc-200 leading-[1.95]">
                مجموعة من الاستراتيجيات التقنية والمحتوى التي تهدف إلى تحسين أداء موقعك الإلكتروني
                ليتوافق مع معايير محركات البحث، وتشمل تحسين بنية الموقع، وتطوير محتوى عالي الجودة،
                واستخدام كلمات مفتاحية مناسبة تجذب الجمهور المستهدف.
              </p>
              <ul className="space-y-3">
                {[
                  "تحسين بنية الموقع وسرعة التحميل",
                  "محتوى عالي الجودة موجّه للجمهور",
                  "كلمات مفتاحية ذات نية شراء",
                  "تقارير أداء واضحة وشهرية",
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
                <span>نتائج مستدامة مبنية على تحسين حقيقي، وليس على اختصارات مؤقتة.</span>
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
              ماذا ستحصل عليه في خدمة تحسين محركات البحث؟
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
              خطة عمل متكاملة تجمع بين التحسين التقني والمحتوى والقياس، لتحسين ظهور موقعك وتسهيل
              وصول عملائك المستهدفين إليه.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SEO_DELIVERABLES.map((feat) => {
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

      {/* 3. SEO Types (Dark Band) */}
      <section className="py-14 sm:py-20 bg-[#070708] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#e11d35]" />
              أنواع خدمات SEO
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              أنواع تحسين محركات البحث التي نقدمها
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-[1.85]">
              SEO ليس خدمة واحدة، بل حل شامل يعزز تواجدك الرقمي ويضعك في صدارة المنافسة عبر
              استراتيجيات تقنية ومحتوى متكاملة.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SEO_TYPES.map((type) => {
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

          {/* Application Fields */}
          <div className="rounded-3xl bg-[#111116] border border-white/10 p-6 sm:p-8 space-y-4">
            <h3 className="text-lg sm:text-xl font-black text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-[#e11d35]" />
              مجالات تطبيق خدماتنا
            </h3>
            <p className="text-sm text-zinc-300 leading-[1.85]">
              نقدم خدماتنا لتلبية احتياجات مجموعة واسعة من المجالات التي تتطلب تحسين ظهورها على
              الإنترنت للوصول إلى جمهورها المستهدف بدقة.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {SEO_FIELDS.map((field) => (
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

      {/* 4. Methodology (Porcelain Band) */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              منهجية العمل
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              كيف نعمل على تحسين موقعك؟
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
              أربع خطوات واضحة نبدأ بتدقيق موقعك وننتهي بتقارير أداء دورية، مع تحديث الاستراتيجية
              باستمرار بناءً على تغييرات السوق والخوارزميات.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SEO_STEPS.map((step) => {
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

      {/* 5. Real Projects with documented SEO scope (Dark Band — Un-cropped object-contain) */}
      <section className="py-14 sm:py-20 bg-[#0b0b0f] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2 mb-2">
                <span className="w-8 h-[2px] bg-[#e11d35]" />
                نماذج حقيقية من أعمالنا
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                مشاريع نفذنا لها تهيئة محركات البحث
              </h2>
            </div>
            <Link
              href="/سابقة-الاعمال/"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-[#ff8a98] min-h-[44px] py-2"
            >
              <span>تصفح كل المشاريع</span>
              <ArrowLeft className="w-4 h-4 text-[#e11d35]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SEO_PROJECTS.map((ex) => {
              const dims = getImgDims(ex.image);
              return (
                <article
                  key={ex.domain}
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
                        alt={ex.title}
                        className="w-full h-full object-contain bg-[#0b0b0f]"
                      />
                    </div>
                    <div className="p-5 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#ff8a98]">{ex.market}</span>
                        <span className="text-xs font-mono text-zinc-400" dir="ltr">
                          {ex.domain}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-extrabold text-white">
                        {ex.title}
                      </h3>
                      <p className="text-xs text-zinc-400 leading-relaxed">{ex.scope}</p>
                    </div>
                  </div>
                  <div className="px-5 py-3.5 border-t border-white/10 flex items-center justify-between gap-3">
                    <Link
                      href={ex.detailPath}
                      className="text-xs font-bold text-white hover:text-[#ff8a98] inline-flex items-center gap-1 min-h-[40px]"
                    >
                      <span>التفاصيل</span>
                      <ArrowLeft className="w-3.5 h-3.5 text-[#e11d35]" />
                    </Link>
                    <a
                      href={ex.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-zinc-300 hover:text-white inline-flex items-center gap-1 min-h-[40px]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>معاينة حية</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Verified SEO FAQs (All in SSR HTML) */}
      <section className="py-14 sm:py-16 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-2">
                <span className="w-8 h-[2px] bg-[#b51226]" />
                إجابات واضحة
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#070708]">
                أسئلة شائعة حول تحسين محركات البحث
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
          <ServicesFaqAccordion items={SEO_FAQS} />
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
