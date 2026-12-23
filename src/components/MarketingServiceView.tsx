import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  CircleDollarSign,
  FileText,
  Globe,
  LineChart,
  Mail,
  Megaphone,
  Music2,
  Search,
  Share2,
  Target,
  ThumbsUp,
  Users,
} from "lucide-react";
import { KAYAN_BRAND } from "@/data/kayan-data";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import ServicesFaqAccordion, { FaqEntry } from "@/components/ServicesFaqAccordion";
import ServiceProjectsShowcase from "@/components/ServiceProjectsShowcase";

// Verbatim marketing types from the archived kayanmedia.com/التسويق-الالكتروني-2/ page
const MARKETING_TYPES = [
  {
    icon: Share2,
    title: "تسويق السوشيال ميديا",
    desc: "إنشاء حملات إبداعية وإدارة الحسابات على المنصات المختلفة مثل فيسبوك وإنستغرام وتويتر لتعزيز الوعي بالعلامة التجارية وزيادة التفاعل مع الجمهور المستهدف.",
  },
  {
    icon: FileText,
    title: "التسويق بالمحتوى",
    desc: "إنتاج محتوى جذاب ومفيد، يشمل المقالات والفيديوهات والمدونات، لتحفيز العملاء المحتملين على التفاعل وبناء علاقة قوية مع العلامة التجارية.",
  },
  {
    icon: Mail,
    title: "تسويق البريد الإلكتروني",
    desc: "تصميم حملات بريد إلكتروني مخصصة وموجهة لتعزيز الولاء وتحفيز العملاء على التفاعل مع العروض والخدمات.",
  },
  {
    icon: Search,
    title: "تحسين محركات البحث (SEO)",
    desc: "تحسين ظهور موقعك في نتائج البحث باستخدام كلمات مفتاحية مستهدفة لجذب زوار مهتمين بخدماتك وزيادة فرص التحويل.",
  },
  {
    icon: CircleDollarSign,
    title: "تسويق الإعلانات المدفوعة",
    desc: "إدارة حملات إعلانات مدفوعة على منصات مثل جوجل وأدووردز لضمان تحقيق نتائج فورية وزيادة العائد على الاستثمار.",
  },
  {
    icon: Users,
    title: "التسويق عبر المؤثرين",
    desc: "التعاون مع مؤثرين متخصصين في مجالك لتعزيز انتشار علامتك التجارية وزيادة المصداقية والثقة بين العملاء المحتملين.",
  },
];

const MARKETING_FIELDS = [
  "المتاجر الإلكترونية",
  "قطاع التعليم",
  "القطاع الطبي",
  "الشركات الصغيرة والمتوسطة",
  "الخدمات السياحية والفندقية",
  "العلامات التجارية الناشئة",
];

// Channels per the approved plan + verified kayan-data.ts
const MARKETING_CHANNELS = [
  {
    icon: Search,
    title: "Google Ads",
    desc: "حملات بحث وإعلانات مدفوعة تلتقط العملاء الذين يبحثون عن خدمتك بالفعل.",
  },
  {
    icon: ThumbsUp,
    title: "Meta",
    desc: "فيسبوك وإنستغرام: استهداف دقيق للجمهور وتحويل الميزانية إلى رسائل ومبيعات قابلة للقياس.",
  },
  {
    icon: Music2,
    title: "TikTok",
    desc: "محتوى قصير وحملات إعلانية للوصول إلى جمهور أوسع في السوق المصري والسعودي.",
  },
];

// Verified deliverables from src/data/kayan-data.ts
const MARKETING_DELIVERABLES = [
  {
    icon: Megaphone,
    title: "إدارة الحملات الإعلانية",
    desc: "إدارة حملات Google Ads وMeta وTikTok بمنهجية قائمة على الأرقام لتحويل الميزانية الإعلانية إلى مكالمات ورسائل ومبيعات فعلية.",
  },
  {
    icon: Target,
    title: "استهداف دقيق",
    desc: "استهداف دقيق للسوق المصري والسعودي يعتمد على تحليل البيانات لاختيار الجمهور والكلمات المفتاحية الأنسب.",
  },
  {
    icon: Globe,
    title: "صفحات هبوط عالية التحويل",
    desc: "إعداد صفحات هبوط عالية التحويل مصممة لتوجيه الزائر إلى الخطوة التالية: رسالة، مكالمة، أو عملية شراء.",
  },
  {
    icon: LineChart,
    title: "قياس وتحسين مستمر",
    desc: "قياس معدل التحويل وتحسين التكلفة باستمرار وفق تقارير دورية دقيقة توضح أداء الحملات.",
  },
];

// Measurement methodology per plan
const MARKETING_STEPS = [
  {
    icon: Target,
    step: "01",
    title: "تحديد الأهداف والجمهور",
    desc: "نفهم نشاطك وأهدافك ونحدد جمهورك المستهدف والمنصات الأنسب والرسالة التسويقية.",
  },
  {
    icon: Share2,
    step: "02",
    title: "إعداد الحملة وصفحة الهبوط",
    desc: "نصمم صفحات هبوط عالية التحويل ونجهز الحملات الإعلانية والمحتوى المناسب لكل منصة.",
  },
  {
    icon: BarChart3,
    step: "03",
    title: "الإطلاق والمتابعة",
    desc: "نطلق الحملات ونراقب الأداء لحظياً: مرات الظهور، النقرات، الرسائل، المكالمات، ومعدل التحويل.",
  },
  {
    icon: LineChart,
    step: "04",
    title: "التحسين والتقارير",
    desc: "نحسّن التكلفة والاستهداف باستمرار بناءً على البيانات ونرسل تقارير دورية دقيقة توضح النتائج.",
  },
];

// Verbatim advantages from the archived page
const MARKETING_ADVANTAGES = [
  {
    icon: Target,
    title: "استراتيجيات مخصصة لكل عميل",
    desc: "كل مشروع فريد من نوعه، لذلك نصمم خططاً تسويقية مخصصة تستهدف احتياجاتك وأهدافك المحددة لتحقيق أقصى تأثير على السوق.",
  },
  {
    icon: BarChart3,
    title: "أحدث الأدوات والتقنيات",
    desc: "نعتمد على أحدث تقنيات التسويق الرقمي وأدوات التحليل لضمان الوصول إلى أفضل النتائج وزيادة الكفاءة.",
  },
  {
    icon: Users,
    title: "فريق عمل محترف ومبدع",
    desc: "فريقنا من خبراء جميع جوانب التسويق الإلكتروني يضمن تنفيذ حملات مبتكرة تلبي احتياجات السوق.",
  },
  {
    icon: CheckCircle2,
    title: "تقارير دقيقة وشفافية كاملة",
    desc: "نوفر تقارير دورية دقيقة توضح أداء الحملات التسويقية لتمنحك صورة واضحة عن النتائج وقرارات أفضل.",
  },
];

export const MARKETING_FAQS: FaqEntry[] = [
  {
    q: "ما هي خدمات التسويق الإلكتروني التي تقدمونها؟",
    a: "نقدم إدارة الحملات الإعلانية المدفوعة، وتحسين محركات البحث (SEO)، وإدارة حسابات التواصل الاجتماعي، والتسويق بالمحتوى، وتسويق البريد الإلكتروني، والتسويق عبر المؤثرين، وتحليل البيانات لتطوير الأداء.",
  },
  {
    q: "على أي منصات تديرون الحملات الإعلانية؟",
    a: "ندير حملات Google Ads وMeta (فيسبوك وإنستغرام) وTikTok، مع استهداف دقيق للسوق المصري والسعودي وإعداد صفحات هبوط عالية التحويل.",
  },
  {
    q: "كيف تقيسون نتائج الحملات؟",
    a: "نراقب مرات الظهور والنقرات والرسائل والمكالمات ومعدل التحويل، ثم نرسل تقارير دورية دقيقة توضح أداء الحملات والخطوات القادمة لتحسين التكلفة والنتائج.",
  },
  {
    q: "هل الحملة الإعلانية مناسبة لكل الأنشطة؟",
    a: "نساعدك في تحديد القنوات والاستراتيجية الأنسب حسب نشاطك وجمهورك المستهدف، ونصمم خطة تسويقية مخصصة تناسب أهدافك وميزانيتك بعد مراجعة متطلباتك.",
  },
];

const RELATED_SERVICES = [
  { title: "تحسين محركات البحث (SEO)", href: "/تحسين-محركات-البحث-seo/", note: "ظهور مستدام في نتائج البحث" },
  { title: "تصميم وتطوير المواقع", href: "/تصميم-مواقع-أنترنت/", note: "موقع سريع مهيأ للتحويل" },
  { title: "المتاجر الإلكترونية", href: "/المتاجر-الالكترونيه/", note: "متاجر مربوطة بالدفع والشحن" },
  { title: "طلب عرض سعر", href: "/طلب-عرض-سعر/", note: "جهّز متطلبات حملتك" },
];

export default function MarketingServiceView() {
  return (
    <>
      {/* 1. Intro Narrative + Services Card */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              التسويق الإلكتروني
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-[1.28]">
              حملات تسويقية مدفوعة تصل إلى جمهورك المستهدف وتُقاس بالأرقام
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              خدمة التسويق الإلكتروني هي الحل العصري للوصول إلى جمهورك المستهدف بفعالية، حيث تعتمد
              على استراتيجيات مبتكرة وأدوات رقمية حديثة للترويج لعلامتك التجارية، وزيادة المبيعات،
              وبناء علاقات قوية مع العملاء. تشمل الخدمة إدارة وسائل التواصل الاجتماعي، وإطلاق الحملات
              الإعلانية المدفوعة، وتصميم محتوى تسويقي يعكس هوية مشروعك.
            </p>
            <p className="text-sm sm:text-base text-[#070708] font-semibold leading-[1.9]">
              ندير حملاتك التسويقية على جوجل ومنصات التواصل الاجتماعي بمنهجية قائمة على الأرقام،
              لتحويل الميزانية الإعلانية إلى مكالمات ورسائل ومبيعات فعلية قابلة للقياس.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                  "مرحباً كيان ميديا، أرغب في إطلاق حملة تسويق إلكتروني لمشروعي."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white text-sm font-bold transition-colors min-h-[44px]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>ابدأ حملتك الآن</span>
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

          {/* Services Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#070708] text-white p-6 sm:p-8 border border-white/10 shadow-xl space-y-5">
              <div className="space-y-1 border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff8a98]">
                  <Megaphone className="w-3.5 h-3.5 text-[#e11d35]" />
                  تعرّف على خدماتنا
                </span>
                <h3 className="text-xl font-black text-white">خدمات التسويق الإلكتروني المتكاملة</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "إدارة الحملات الإعلانية المدفوعة",
                  "تحسين محركات البحث (SEO)",
                  "إدارة حسابات التواصل الاجتماعي",
                  "التسويق بالمحتوى",
                  "تحليل البيانات لتطوير الأداء",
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
              <p className="text-xs text-zinc-300 leading-relaxed pt-1">
                نصمم استراتيجيات تسويقية مخصصة تناسب طبيعة عملك واحتياجات جمهورك المستهدف.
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
              ماذا ستحصل عليه في خدمة التسويق الإلكتروني؟
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
              خطة تسويقية متكاملة من الاستهداف وحتى القياس، لتحويل الميزانية الإعلانية إلى نتائج
              فعلية يمكن متابعتها وتحسينها.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {MARKETING_DELIVERABLES.map((feat) => {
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

      {/* 3. Channels + Fields (Dark Band) */}
      <section className="py-14 sm:py-20 bg-[#070708] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#e11d35]" />
              القنوات الإعلانية
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              منصات نُدير عليها حملاتك
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {MARKETING_CHANNELS.map((ch) => {
              const Icon = ch.icon;
              return (
                <article
                  key={ch.title}
                  className="p-6 rounded-2xl bg-[#111116] border border-white/10 hover:border-[#e11d35]/60 transition-all space-y-3"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#e11d35]/15 text-[#ff8a98] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-white" dir="ltr">
                    {ch.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-[1.85]">{ch.desc}</p>
                </article>
              );
            })}
          </div>

          <div className="rounded-3xl bg-[#111116] border border-white/10 p-6 sm:p-8 space-y-4">
            <h3 className="text-lg sm:text-xl font-black text-white">مجالات تطبيق خدماتنا</h3>
            <p className="text-sm text-zinc-300 leading-[1.85]">
              ندرك أن لكل نشاط تجاري خصوصيته، لذا نصمم استراتيجيات تسويقية مخصصة تتناسب مع طبيعة
              نشاطك التجاري وتحقق التفاعل الأمثل مع جمهورك المستهدف.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {MARKETING_FIELDS.map((field) => (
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

      {/* 4. Marketing Types (Porcelain Band) */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              أنواع التسويق
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              أنواع التسويق الإلكتروني التي نقدمها
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MARKETING_TYPES.map((type) => {
              const Icon = type.icon;
              return (
                <article
                  key={type.title}
                  className="p-6 rounded-2xl bg-white border border-black/10 hover:border-[#b51226]/50 transition-all space-y-3"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#070708] text-white flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#070708]">
                    {type.title}
                  </h3>
                  <p className="text-sm text-zinc-700 leading-[1.85]">{type.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Measurement Methodology + Advantages (Dark Band) */}
      <section className="py-14 sm:py-20 bg-[#0b0b0f] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="space-y-8">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#e11d35]" />
                منهجية القياس
              </p>
              <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                كيف نُدير حملتك ونقيس نتائجها؟
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {MARKETING_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <article
                    key={step.step}
                    className="p-6 rounded-2xl bg-[#111116] border border-white/10 space-y-3 relative overflow-hidden"
                  >
                    <span className="absolute top-4 left-4 text-3xl font-black text-white/5" dir="ltr">
                      {step.step}
                    </span>
                    <span className="w-10 h-10 rounded-xl bg-[#e11d35] text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-white">
                      {step.title}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-[1.85]">{step.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="space-y-8">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#e11d35]" />
                لماذا كيان ميديا؟
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                مزايا التسويق مع كيان ميديا
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {MARKETING_ADVANTAGES.map((adv) => {
                const Icon = adv.icon;
                return (
                  <article
                    key={adv.title}
                    className="p-6 rounded-2xl bg-[#111116] border border-white/10 hover:border-[#e11d35]/60 transition-all space-y-3"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#e11d35]/15 text-[#ff8a98] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-base font-extrabold text-white">{adv.title}</h3>
                    <p className="text-sm text-zinc-300 leading-[1.85]">{adv.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ServiceProjectsShowcase
        service="marketing"
        title="مشاريع حقيقية وصلت لعملائها"
        description="نماذج من مشاريع كيان ميديا المبنية على وضوح العرض وسرعة الوصول وطلبات العملاء المباشرة عبر الهاتف وواتساب."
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
                أسئلة شائعة حول التسويق الإلكتروني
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
          <ServicesFaqAccordion items={MARKETING_FAQS} />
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
