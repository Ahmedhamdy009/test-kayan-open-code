import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Gauge,
  Globe,
  LayoutTemplate,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { KAYAN_BRAND, KAYAN_PROJECT_COUNT } from "@/data/kayan-data";
import { getImgDims, getSrcSet } from "@/data/image-dims";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import ServicesFaqAccordion, { FaqEntry } from "@/components/ServicesFaqAccordion";

// Verbatim website types from live kayanmedia.com/تصميم-مواقع-أنترنت/
const WEBSITE_TYPES = [
  {
    icon: Globe,
    title: "المواقع التعريفية",
    desc: "نصمم مواقع تعريفية احترافية تعرض هوية شركتك، خدماتك، ومنتجاتك بشكل جذاب ومنظم، لتعزيز حضورك الرقمي وتواصل فعال مع العملاء.",
    href: "/طلب-عرض-سعر/",
    cta: "اطلب موقعاً تعريفياً",
  },
  {
    icon: ShoppingBag,
    title: "المتاجر الإلكترونية",
    desc: "نقدم تصميمات متكاملة للمتاجر الإلكترونية تتيح لك إدارة المبيعات عبر الإنترنت بسهولة، مع توفير تجربة شراء آمنة وسلسة لعملائك.",
    href: "/المتاجر-الالكترونيه/",
    cta: "صفحة المتاجر الإلكترونية",
  },
  {
    icon: BookOpen,
    title: "المدونات",
    desc: "نبدع في تصميم المدونات التي تتيح لك نشر المحتوى بطريقة جذابة ومنظمة، مع تحسينات تساعد على تعزيز تفاعل الزوار وزيادة الوصول.",
    href: "/طلب-عرض-سعر/",
    cta: "اطلب تصميم مدونة",
  },
];

// Verbatim features from live kayanmedia.com/تصميم-مواقع-أنترنت/
const WEB_FEATURES = [
  {
    icon: LayoutTemplate,
    title: "تجربة مستخدم سلسة",
    desc: "نحن نركز على تقديم تجربة مستخدم سلسة ومتوافقة مع أحدث المعايير في تصميم واجهات المستخدم (UI/UX). مواقعنا تتيح للزوار التنقل بين الصفحات بسهولة وسرعة، مما يساعد في تحسين التفاعل وزيادة مدة بقاء الزوار على الموقع.",
  },
  {
    icon: Gauge,
    title: "سرعة تحميل",
    desc: "نولي اهتماماً كبيراً لتحسين سرعة الموقع وأدائه، لأن سرعة التحميل تؤثر بشكل مباشر على تجربة المستخدم. في كيان ميديا، نضمن أن مواقعنا تعمل بسرعة فائقة دون التضحية بالجودة، مما يعزز رضا الزوار ويحسن ترتيب الموقع في محركات البحث.",
  },
  {
    icon: SlidersHorizontal,
    title: "لوحات تحكم مرنة",
    desc: "نقدم لوحات تحكم مصممة لتكون مرنة وسهلة الاستخدام، تمكنك من إدارة وتحديث محتوى موقعك بكل سهولة. سواء كنت ترغب في تعديل النصوص، إضافة صور، أو تحديث المنتجات، فإن لوحات التحكم التي نقدمها تسهل عليك كل العمليات.",
  },
  {
    icon: ShieldCheck,
    title: "أمان وحماية متقدمة",
    desc: "مواقعك مع كيان ميديا تتمتع بمستوى عالٍ من الأمان والحماية. نستخدم أحدث البروتوكولات الأمنية لحماية بياناتك وبيانات عملائك من التهديدات الإلكترونية، مما يضمن لك ولعملائك بيئة تصفح آمنة وخالية من المشاكل.",
  },
];

// What the client actually receives with every website project (grounded in the documented service deliverables)
const WEB_DELIVERABLES = [
  {
    title: "تصميم مخصص يعكس هوية نشاطك",
    desc: "واجهة مصممة خصيصاً لنشاطك وجمهورك بدلاً من قالب جاهز، بهوية بصرية متسقة ورسالة واضحة.",
  },
  {
    title: "توافق كامل مع الجوال والسيو",
    desc: "تصميم Responsive متجاوب مع جميع الشاشات، مع بنية برمجية نظيفة وتهيئة تقنية أساسية لمحركات البحث.",
  },
  {
    title: "سرعة تحميل عالية",
    desc: "تحسين الأداء وسرعة التحميل لتجربة تصفح سلسة ورفع رضا الزوار وجاهزية الظهور في نتائج البحث.",
  },
  {
    title: "لوحة تحكم مرنة وسهلة",
    desc: "إدارة النصوص والصور والمنتجات وتحديث المحتوى بنفسك بسهولة دون الحاجة إلى مبرمج.",
  },
  {
    title: "أمان وحماية متقدمة",
    desc: "شهادة SSL وتشفير البيانات ونسخ احتياطي دوري لحماية موقعك وبيانات عملائك من التهديدات.",
  },
  {
    title: "تكامل ودعم فني مستمر",
    desc: "ربط واتساب ونماذج التواصل مع الموقع، ودعم فني وتحديثات مستمرة بعد الإطلاق.",
  },
];

// Verbatim 4-step workflow from live kayanmedia.com/تصميم-مواقع-أنترنت/
const WEB_WORKFLOW = [
  { step: "01", title: "دراسة الاحتياجات" },
  { step: "02", title: "تصميم مبدئي" },
  { step: "03", title: "التطوير والاختبار" },
  { step: "04", title: "الدعم المستمر" },
];

// 3 verified live website projects (un-cropped object-contain, zero duplicates)
const WEB_EXAMPLES = [
  {
    title: "شركة سنود الفندقية",
    domain: "snoodhotels.sa",
    market: "السعودية",
    image: "/images/projects/snoodhotels.webp",
    liveUrl: "https://www.snoodhotels.sa/",
    detailPath: "/سابقة أعمالنا/شـركة-سـنود-الفندقية/",
  },
  {
    title: "مؤسسة تفاصيل المعمار الحديث",
    domain: "tfasilalmeamar.com",
    market: "السعودية",
    image: "/images/projects/tfasil.webp",
    liveUrl: "http://tfasilalmeamar.com/",
    detailPath: "/سابقة أعمالنا/مؤسسة-تفاصيل-المعمار-الحديث/",
  },
  {
    title: "آي بي إس للخدمات البترولية",
    domain: "ips-eg.org",
    market: "مصر",
    image: "/images/projects/ips-eg.webp",
    liveUrl: "https://ips-eg.org/",
    detailPath: "/سابقة أعمالنا/i-p-s-petroleum-services/",
  },
];

// Verbatim official Web Design FAQs (zero prices, zero ranking guarantees)
export const WEB_FAQS: FaqEntry[] = [
  {
    q: "ما هي تكلفة تصميم موقع إلكتروني في شركة كيان ميديا؟",
    a: "تختلف التكلفة بناءً على حجم المشروع والمميزات المطلوبة. في كيان ميديا، نقدم باقات متنوعة تناسب الشركات الناشئة والكبرى، مع ضمان الحصول على أفضل قيمة مقابل السعر، مع تصميمات حصرية وبرمجة خاصة تدعم نمو أعمالك.",
  },
  {
    q: "كم يستغرق وقت تصميم المواقع لدى كيان ميديا؟",
    a: "يستغرق تصميم موقع تعريفي عادةً من 10 إلى 15 يوم عمل، بينما قد تستغرق المتاجر الإلكترونية والمشاريع الكبيرة وقتاً أطول. نحن نلتزم في كيان ميديا بجدول زمني محدد لضمان تسليم مشروعك في أسرع وقت وبأعلى جودة.",
  },
  {
    q: "هل جميع المواقع التي تصممها كيان ميديا متوافقة مع الجوال والسيو؟",
    a: 'بكل تأكيد؛ نلتزم بتصميم مواقع "Responsive" متوافقة تماماً مع جميع الشاشات. كما يتم تهيئة البنية التحتية للموقع برمجياً لتكون صديقة لمحركات البحث (SEO) لتسهيل تصدرك للنتائج الأولى.',
  },
  {
    q: "كيف تضمن كيان ميديا حماية وأمان المواقع الإلكترونية؟",
    a: "نحن نضع الأمان في مقدمة أولوياتنا. نستخدم أحدث بروتوكولات الحماية، وتشفير البيانات، وشهادات SSL، مع توفير نسخ احتياطي دوري لضمان حماية موقعك من أي ثغرات برمجية أو هجمات إلكترونية.",
  },
];

const RELATED_SERVICES = [
  { title: "المتاجر الإلكترونية", href: "/المتاجر-الالكترونيه/", note: "بيع أونلاين وربط الدفع والشحن" },
  { title: "تحسين محركات البحث (SEO)", href: "/تحسين-محركات-البحث-seo/", note: "تحسين الظهور والوصول لعملاء جدد" },
  { title: "الاستضافة والدعم الفني", href: "/استضافة-مواقع-ودعم-فني/", note: "استقرار وحماية ونسخ احتياطي" },
  { title: "سابقة الأعمال", href: "/سابقة-الاعمال/", note: `استعرض ${KAYAN_PROJECT_COUNT} مشروعاً حقيقياً` },
];

export default function WebDesignServiceView() {
  return (
    <>
      {/* 1. Original Verbatim Narrative + 4-Step Workflow */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              في كيان ميديا لتصميم مواقع الإنترنت
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-[1.28]">
              نحن ندرك أن تصميم موقعك الإلكتروني هو الخطوة الأولى نحو بناء هوية رقمية ناجحة
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              ولذلك نقدم لك خدمة تصميم مواقع متكاملة تجمع بين الجمالية والكفاءة. فريقنا في كيان
              ميديا يعمل بجد لتصميم مواقع الإنترنت التي تناسب كافة الأنشطة التجارية، بدءاً من
              المواقع التعريفية البسيطة وحتى المتاجر الإلكترونية المتقدمة. هدفنا هو أن نقدم لك
              موقعاً إلكترونياً يعكس احترافية عملك ويحقق تجربة مستخدم مميزة.
            </p>
            <p className="text-sm sm:text-base text-[#070708] font-semibold leading-[1.9]">
              في كيان ميديا، نحن لا نصمم مواقع فقط، بل نصمم مستقبلاً رقمياً يتناسب مع طموحاتك.
              دعنا نصمم لك موقعاً إلكترونياً احترافياً يعكس رؤيتك ويحقق أهدافك.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                  "مرحباً كيان ميديا، أرغب في طلب تحليل موقعي مجاناً وخدمة تصميم المواقع."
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
                <span>اطلب موقعك الآن</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Original 4-Step Workflow */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#070708] text-white p-6 sm:p-8 border border-white/10 shadow-xl space-y-5">
              <div className="space-y-1 border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff8a98]">
                  <Sparkles className="w-3.5 h-3.5 text-[#e11d35]" />
                  مسار العمل الواضح
                </span>
                <h3 className="text-xl font-black text-white">خطوات تصميم موقعك</h3>
              </div>
              <ol className="space-y-3.5">
                {WEB_WORKFLOW.map((st) => (
                  <li
                    key={st.step}
                    className="flex items-center gap-4 p-3.5 rounded-2xl bg-white/[0.05] border border-white/10"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#e11d35] text-white font-mono font-black text-sm flex items-center justify-center shrink-0">
                      {st.step}
                    </span>
                    <span className="font-extrabold text-base text-white">{st.title}</span>
                  </li>
                ))}
              </ol>
              <p className="text-xs text-zinc-300 leading-relaxed pt-1 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#e11d35] shrink-0 mt-0.5" />
                <span>تصميم مخصص يناسب هوية شركتك ومتوافق مع جميع الأجهزة ومحركات البحث.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What You Get (White Band) */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              ماذا ستحصل عليه؟
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              ماذا ستحصل عليه في خدمة تصميم المواقع؟
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
              كل ما يحتاجه موقعك ليحقق أهدافك: تصميم مخصص، أداء سريع، توافق مع الجوال والسيو،
              لوحة تحكم مرنة، وحماية ودعم مستمر بعد الإطلاق.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WEB_DELIVERABLES.map((item) => (
              <article
                key={item.title}
                className="p-6 rounded-3xl bg-[#f6f6f8] border border-black/10 space-y-2.5"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#e11d35] shrink-0" />
                  <h3 className="text-base sm:text-lg font-extrabold text-[#070708]">{item.title}</h3>
                </div>
                <p className="text-sm text-zinc-700 leading-[1.85]">{item.desc}</p>
              </article>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                "مرحباً كيان ميديا، أرغب في تحليل موقعي مجاناً وخدمة تصميم المواقع."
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
      </section>

      {/* 3. Original Website Types (Porcelain Band) */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-2.5">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              ماذا نقدم لك؟
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              أنواع المواقع الإلكترونية
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WEBSITE_TYPES.map((type) => {
              const Icon = type.icon;
              return (
                <article
                  key={type.title}
                  className="p-7 rounded-3xl bg-white border border-black/10 hover:border-[#e11d35]/60 transition-all flex flex-col justify-between gap-6 shadow-sm"
                >
                  <div className="space-y-4">
                    <span className="w-12 h-12 rounded-2xl bg-[#e11d35]/10 text-[#b51226] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#070708]">
                      {type.title}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
                      {type.desc}
                    </p>
                  </div>
                  <Link
                    href={type.href}
                    className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#070708] hover:text-[#b51226] transition-colors min-h-[44px] py-2"
                  >
                    <span>{type.cta}</span>
                    <ArrowLeft className="w-4 h-4 text-[#e11d35]" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Original Features Section (White Band) */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              تعرّف على
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              ميزات تصميم الموقع الإلكتروني لدينا
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
              في كيان ميديا، نسعى لتقديم حلول تصميم مواقع إلكترونية مبتكرة وفعالة تضمن لعملائنا
              التميز في عالم الإنترنت. نحن ندمج بين الجماليات والأداء العالي لتقديم مواقع تجمع بين
              الجاذبية البصرية والتجربة المثالية للمستخدم.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WEB_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <article
                  key={feat.title}
                  className="p-6 sm:p-7 rounded-3xl bg-[#f6f6f8] border border-black/10 space-y-3.5"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-11 h-11 rounded-xl bg-[#070708] text-white flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#070708]">
                      {feat.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
                    {feat.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Real Live Website Examples (Dark Band — Un-cropped object-contain) */}
      <section className="py-14 sm:py-20 bg-[#070708] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2 mb-2">
                <span className="w-8 h-[2px] bg-[#e11d35]" />
                نماذج حقيقية من أعمالنا
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                مواقع إلكترونية نفذناها لعملائنا
              </h2>
            </div>
            <Link
              href="/سابقة-الاعمال/"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-[#ff8a98] min-h-[44px] py-2"
            >
              <span>تصفح {KAYAN_PROJECT_COUNT} مشروعاً مميزاً</span>
              <ArrowLeft className="w-4 h-4 text-[#e11d35]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WEB_EXAMPLES.map((ex) => {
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

      {/* 5. Official Web Design FAQs (All in SSR HTML) */}
      <section className="py-14 sm:py-16 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-2">
                <span className="w-8 h-[2px] bg-[#b51226]" />
                إجابات واضحة
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#070708]">
                أسئلة شائعة حول تصميم المواقع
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
          <ServicesFaqAccordion items={WEB_FAQS} />
        </div>
      </section>

      {/* 6. Related Canonical Internal Links */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="text-xl sm:text-2xl font-black text-[#070708]">خدمات وروابط مرتبطة</h2>
          <div className="rounded-2xl bg-[#070708] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-extrabold text-[#ff8a98]">للسوق المصري تحديداً</p>
              <h3 className="text-lg sm:text-xl font-black leading-snug">
                شركة تصميم مواقع في مصر — دليل الاختيار والتنفيذ
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                هذه الصفحة تعرض خدمة تصميم المواقع بشكل عام. إذا كان نشاطك في مصر وتريد تفاصيل
                السوق المصري وأنواع المواقع ومراحل التنفيذ وطريقة الاختيار، اطّلع على الصفحة
                المتخصصة.
              </p>
            </div>
            <Link
              href="/web-design-company-in-egypt/"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-zinc-200 text-[#070708] text-sm font-extrabold transition-colors min-h-[44px] shrink-0"
            >
              <span>تصفح صفحة مصر</span>
              <ArrowLeft className="w-4 h-4 text-[#e11d35]" />
            </Link>
          </div>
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
