import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Compass,
  Globe,
  Layers,
  Megaphone,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  KAYAN_BRAND,
  KAYAN_SERVICES,
  KAYAN_STATS,
  METHODOLOGY_STEPS,
} from "@/data/kayan-data";
import { getImgDims, getSrcSet } from "@/data/image-dims";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import ServicesFaqAccordion, { FaqEntry } from "@/components/ServicesFaqAccordion";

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

// Verified service visuals: live project screenshots for web design & e-commerce,
// and official Kayan Media service visuals (local WordPress media library) for the remaining six.
const VERIFIED_SERVICE_THUMBS: Record<string, { src: string; alt: string }> = {
  "web-design": {
    src: "/images/projects/snoodhotels.webp",
    alt: "مثال حي لتصميم موقع إلكتروني — شركة سنود الفندقية",
  },
  ecommerce: {
    src: "/images/projects/elmishkah.webp",
    alt: "مثال حي لمتجر إلكتروني — مؤسسة المشكاة للنجف والفيرفورجيه",
  },
  seo: {
    src: "/images/services/seo.webp",
    alt: "تحسين محركات البحث — نمو ظهور موقعك في نتائج جوجل",
  },
  "mobile-apps": {
    src: "/images/services/mobile-apps.webp",
    alt: "برمجة تطبيقات الموبايل — تطبيقات أندرويد وآيفون",
  },
  marketing: {
    src: "/images/services/marketing.webp",
    alt: "التسويق الإلكتروني — حملات وإدارة منصات التواصل",
  },
  branding: {
    src: "/images/services/branding.webp",
    alt: "تصميم الهوية التجارية — دليل بصري متكامل للعلامة",
  },
  "erp-crm": {
    src: "/images/services/erp-crm.webp",
    alt: "أنظمة ERP و CRM — إدارة العملاء والمخزون والمبيعات",
  },
  "hosting-support": {
    src: "/images/services/hosting-support.webp",
    alt: "الاستضافة السحابية والدعم الفني — استقرار وحماية",
  },
};

const QUICK_ROUTER_CASES = [
  {
    q: "عندك مشروع وتحتاج حضوراً احترافياً على الإنترنت؟",
    answer: "ابدأ بتصميم موقع تعريفي أو مؤسسي",
    href: "/تصميم-مواقع-أنترنت/",
    icon: Globe,
  },
  {
    q: "تبيع منتجات وتريد التوسع في البيع أونلاين؟",
    answer: "أنشئ متجراً إلكترونياً متكاملاً",
    href: "/المتاجر-الالكترونيه/",
    icon: ShoppingBag,
  },
  {
    q: "لديك موقع لكنه لا يجلب عملاء جدداً من جوجل؟",
    answer: "ابدأ بخطة تحسين محركات البحث (SEO)",
    href: "/تحسين-محركات-البحث-seo/",
    icon: TrendingUp,
  },
  {
    q: "تحتاج إدارة المبيعات والعملاء والمخزون في مكان واحد؟",
    answer: "اكتشف أنظمة ERP و CRM",
    href: "/أنظمة-erp-و-crm/",
    icon: Layers,
  },
];

// All 5 verbatim official FAQs from live kayanmedia.com/خدماتنا/
const OFFICIAL_SERVICES_FAQS: FaqEntry[] = [
  {
    q: "ما هي تكلفة تصميم موقع إلكتروني في شركة كيان ميديا؟",
    a: "تختلف التكلفة بناءً على حجم المشروع والمميزات المطلوبة. في كيان ميديا، نقدم باقات متنوعة تناسب الشركات الناشئة والكبرى، مع ضمان الحصول على أفضل قيمة مقابل السعر، مع تصميمات حصرية وبرمجة خاصة تدعم نمو أعمالك.",
  },
  {
    q: "كم يستغرق وقت تصميم المواقع لدى أفضل شركة تصميم مواقع؟",
    a: "يستغرق تصميم موقع تعريفي عادةً من 10 إلى 15 يوم عمل، بينما قد تستغرق المتاجر الإلكترونية والمشاريع الكبيرة وقتاً أطول. نحن نلتزم في كيان ميديا بجدول زمني محدد لضمان تسليم مشروعك في أسرع وقت وبأعلى جودة.",
  },
  {
    q: "هل جميع المواقع التي تصممها كيان ميديا متوافقة مع الجوال والسيو؟",
    a: 'بكل تأكيد؛ كشركة تصميم مواقع رائدة، نلتزم بتصميم مواقع "Responsive" متوافقة تماماً مع جميع الشاشات. كما يتم تهيئة البنية التحتية للموقع برمجياً لتكون صديقة لمحركات البحث (SEO) لتسهيل تصدرك للنتائج الأولى.',
  },
  {
    q: "هل توفر كيان ميديا خدمات تحسين محركات البحث (SEO) للمواقع القائمة؟",
    a: "نعم، نحن لا نصمم المواقع فحسب، بل نقدم استراتيجيات SEO متكاملة تشمل فحص الموقع، وتحسين الكلمات المفتاحية، وبناء الروابط الخلفية لزيادة الترافيك والزيارات المستهدفة لموقعك من السوق السعودي والمصري.",
  },
  {
    q: "كيف تضمن كيان ميديا حماية وأمان المواقع الإلكترونية؟",
    a: "نحن نضع الأمان في مقدمة أولوياتنا. نستخدم أحدث بروتوكولات الحماية، وتشفير البيانات، وشهادات SSL، مع توفير نسخ احتياطي دوري لضمان حماية موقعك من أي ثغرات برمجية أو هجمات إلكترونية.",
  },
];

// 4 exact verbatim bullets from the live /خدماتنا/ closing section
const OFFICIAL_CLOSING_POINTS = [
  {
    title: "تطبيقات متكاملة مع موقعك:",
    desc: "ربط كامل وسلس بين تصميم الموقع وتطبيق الموبايل لضمان تحديث البيانات لحظياً.",
  },
  {
    title: "تجربة مستخدم فائقة (UX):",
    desc: "واجهات ذكية تجعل تصفح تطبيقك متعة، مما يزيد من معدلات الاحتفاظ بالمستخدمين.",
  },
  {
    title: "برمجة قوية ومستقرة:",
    desc: "نستخدم أحدث التقنيات لضمان تطبيق سريع، آمن، ولا يتوقف عن العمل مهما زاد ضغط الزوار.",
  },
  {
    title: "دعم فني وتطوير مستمر:",
    desc: "نحن معك من مرحلة الفكرة وحتى رفع التطبيق على Google Play و App Store مع تحديثات دورية.",
  },
];

export default function ServicesHubView() {
  return (
    <>
      {/* 1. Slim Trust Counters Strip (Exact 4 homepage values & meanings) */}
      <section className="bg-[#0e0e11] text-white border-b border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {KAYAN_STATS.map((st, idx) => (
            <div
              key={st.label}
              className={`pr-4 ${
                idx === 0 ? "border-r-2 border-[#e11d35]" : "border-r border-white/15"
              }`}
            >
              <div
                className={`text-2xl sm:text-3xl font-black leading-none ${
                  idx === 3 ? "text-[#ff475f]" : "text-white"
                }`}
                dir="ltr"
              >
                {st.value}
              </div>
              <p className="text-xs sm:text-sm text-zinc-300 mt-1">{st.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Unified 8-Service Cards Grid (Exact preserved Arabic URLs) */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-2.5">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              اختر الخدمة المناسبة لنشاطك
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              ثماني خدمات رقمية متكاملة تحت سقف واحد
            </h2>
          </div>

          {/* Quick contact / service shortcuts at the top of the services page */}
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/أتصل-بنا/"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#070708] hover:bg-[#e11d35] text-white text-sm font-extrabold transition-colors min-h-[44px]"
            >
              أرسل طلبك عبر نموذج التواصل
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <Link
              href="/طلب-عرض-سعر/"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white text-sm font-bold transition-colors min-h-[44px]"
            >
              اطلب عرض سعر مخصص
            </Link>
            <Link
              href="/مواقع-تعريفية/"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-black/15 hover:border-[#070708] text-[#070708] text-sm font-bold transition-colors min-h-[44px]"
            >
              تصميم موقع تعريفي
            </Link>
            <Link
              href="/web-design-company-in-egypt/"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-black/15 hover:border-[#070708] text-[#070708] text-sm font-bold transition-colors min-h-[44px]"
            >
              شركة تصميم مواقع في مصر
            </Link>
            <a
              href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                "مرحباً كيان ميديا، أرغب في الاستفسار عن خدماتكم."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white text-sm font-bold transition-colors min-h-[44px]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              واتساب مباشر
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {KAYAN_SERVICES.map((srv, idx) => {
              const Icon = SERVICE_ICONS[srv.id] || Globe;
              const thumb = VERIFIED_SERVICE_THUMBS[srv.id];
              const showFreeAudit = srv.id === "web-design" || srv.id === "seo";
              const dims = thumb ? getImgDims(thumb.src) : undefined;
              return (
                <article
                  key={srv.id}
                  className="group rounded-3xl bg-[#f6f6f8] border border-black/10 hover:border-[#e11d35] transition-all flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {thumb && dims && (
                      <div className="aspect-[2.15/1] bg-[#0b0b0f] border-b border-black/10 overflow-hidden">
                        <img
                          src={thumb.src}
                          srcSet={getSrcSet(thumb.src)}
                          sizes="(max-width: 768px) 100vw, 600px"
                          width={dims.width}
                          height={dims.height}
                          loading="lazy"
                          decoding="async"
                          alt={thumb.alt}
                          className="w-full h-full object-contain bg-[#0b0b0f] transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                    )}

                    <div className="p-6 sm:p-7 space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <span className="w-11 h-11 rounded-xl bg-[#070708] group-hover:bg-[#e11d35] text-white flex items-center justify-center shrink-0 transition-colors">
                            <Icon className="w-5 h-5" />
                          </span>
                          <div>
                            <span className="text-xs font-bold text-[#b51226]">
                              {String(idx + 1).padStart(2, "0")} • {srv.enTag}
                            </span>
                            <h3 className="text-xl sm:text-2xl font-extrabold text-[#070708] mt-0.5">
                              <Link
                                href={srv.href}
                                className="hover:text-[#b51226] transition-colors inline-block py-1"
                              >
                                {srv.title}
                              </Link>
                            </h3>
                          </div>
                        </div>
                        <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white border border-black/10 text-zinc-700 shrink-0 hidden sm:inline-block">
                          مصر • السعودية
                        </span>
                      </div>

                      <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                        {srv.fullDesc}
                      </p>

                      <ul className="grid grid-cols-1 gap-2 pt-1">
                        {srv.features.slice(0, 3).map((feat) => (
                          <li key={feat} className="text-xs sm:text-sm text-[#070708] flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-[#e11d35] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-4 bg-white/80 border-t border-black/8 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={srv.href}
                      className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#070708] hover:text-[#b51226] transition-colors min-h-[44px] py-2"
                    >
                      <span>استعرض الخدمة</span>
                      <ArrowLeft className="w-4 h-4 text-[#e11d35]" />
                    </Link>
                    <div className="flex flex-wrap items-center gap-2">
                      {showFreeAudit && (
                        <a
                          href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                            `مرحباً كيان ميديا، أرغب في طلب تحليل موقعي مجاناً (${srv.title}).`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold px-3.5 py-2.5 rounded-lg border border-black/15 hover:border-[#007a52] text-[#070708] hover:text-[#007a52] transition-colors min-h-[44px] inline-flex items-center"
                        >
                          تحليل موقعك مجاناً
                        </a>
                      )}
                      <Link
                        href="/طلب-عرض-سعر/"
                        className="text-xs font-bold px-4 py-2.5 rounded-lg bg-[#e11d35] hover:bg-[#be1227] text-white transition-colors min-h-[44px] inline-flex items-center"
                      >
                        اطلب عرض سعر
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. «مش عارف تبدأ منين؟» Quick Guidance Router */}
      <section className="py-12 sm:py-16 bg-[#070708] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2 mb-2">
                <Compass className="w-4 h-4 text-[#e11d35]" />
                توجيه سريع
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                غير متأكد من أين تبدأ؟
              </h2>
            </div>
            <a
              href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                "مرحباً كيان ميديا، أحتاج مساعدة في اختيار الخدمة الأنسب لمشروعي."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white text-sm font-bold transition-colors min-h-[44px] self-start sm:self-auto"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>كلمنا واتساب ونوجّهك</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {QUICK_ROUTER_CASES.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group p-5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-[#e11d35] transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <span className="w-10 h-10 rounded-xl bg-[#e11d35]/15 text-[#ff8a98] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <p className="text-sm font-bold text-white leading-relaxed">{item.q}</p>
                  </div>
                  <span className="text-xs font-extrabold text-[#ff8a98] group-hover:text-white inline-flex items-center gap-1.5">
                    <span>{item.answer}</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Official Verbatim Intro Paragraph + Compact 5-Step Strip */}
      <section className="py-14 sm:py-16 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              رؤيتنا للخدمة المتكاملة
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#070708] leading-snug">
              حلول رقمية تجمع بين الابتكار والجودة
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              في كيان ميديا، نقدم لك مجموعة شاملة من الخدمات الرقمية التي تجمع بين الابتكار والجودة
              لتلبية جميع احتياجاتك في عالم التكنولوجيا، بدءاً من تصميم وتطوير مواقع الويب والتطبيقات
              المخصصة، وصولاً إلى استراتيجيات التسويق الإلكتروني المتقدمة وتحسين محركات البحث،
              بالإضافة إلى تصميم الهوية البصرية المميزة وخدمات حجز الدومين والاستضافة، كل ذلك لضمان
              تحقيق أفضل النتائج وتعزيز حضورك الرقمي بطرق مبدعة وفعالة. تعرّف على تفاصيل خدمة{" "}
              <Link
                href="/تصميم-مواقع-أنترنت/"
                className="font-bold text-[#b51226] hover:underline"
              >
                خدمة تصميم المواقع
              </Link>{" "}
              التي نقدمها، ولتفاصيل السوق المصري راجع صفحة{" "}
              <Link
                href="/web-design-company-in-egypt/"
                className="font-bold text-[#b51226] hover:underline"
              >
                شركة تصميم مواقع في مصر
              </Link>
              .
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/تصميم-مواقع-انترنت/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-black/15 hover:border-[#070708] text-[#070708] text-sm font-bold transition-colors min-h-[44px]"
              >
                <span>تعرّف على من نحن</span>
              </Link>
              <Link
                href="/سابقة-الاعمال/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#070708] hover:bg-[#e11d35] text-white text-sm font-bold transition-colors min-h-[44px]"
              >
                <span>تصفح سابقة الأعمال</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-black/10 space-y-4">
            <h2 className="text-xl font-black text-[#070708]">
              خطوات العمل المختصرة في كل مشروع
            </h2>
            <ol className="divide-y divide-black/8">
              {METHODOLOGY_STEPS.map((st) => (
                <li key={st.step} className="py-3.5 flex items-start gap-3.5">
                  <span className="font-mono text-base font-black text-[#b51226] shrink-0 mt-0.5">
                    {st.step}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-[#070708]">{st.title}</p>
                    <p className="text-[13px] text-zinc-700 leading-relaxed mt-1">{st.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. Verbatim Official «أسئلة قد تهمك» (All 5 FAQs in SSR HTML) */}
      <section className="py-14 sm:py-16 bg-white border-b border-black/8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-2">
                <span className="w-8 h-[2px] bg-[#b51226]" />
                إجابات مباشرة
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#070708]">أسئلة قد تهمك</h2>
            </div>
            <Link
              href="/الأسئلة-الشائعة/"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#070708] hover:text-[#b51226] min-h-[40px] py-1"
            >
              <span>كل الأسئلة الشائعة</span>
              <ArrowLeft className="w-4 h-4 text-[#e11d35]" />
            </Link>
          </div>

          <ServicesFaqAccordion items={OFFICIAL_SERVICES_FAQS} />
        </div>
      </section>

      {/* 6. Official Verbatim Closing Block (No WordPress artifact "هذا تنبيه", No unapproved discount!) */}
      <section className="py-14 sm:py-16 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-[#070708] text-white p-7 sm:p-11 border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff8a98]">
                <Sparkles className="w-4 h-4 text-[#e11d35]" />
                خطوتك التالية
              </span>
              <h2 className="text-2xl sm:text-3xl font-black leading-snug">
                جاهز لتحويل زوار موقعك إلى عملاء دائمين؟
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-[1.85]">
                تصميم الموقع هو مجرد البداية، النجاح الحقيقي هو أن يجدك العميل المناسب في الوقت
                المناسب. في كيان ميديا، نصمم لك موقعاً يجمع بين سرعة الأداء وقوة السيو لينافس في
                الصدارة ويحقق لك أعلى عائد على الاستثمار.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/طلب-عرض-سعر/"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white text-sm font-extrabold transition-colors min-h-[44px]"
                >
                  <span>اطلب عرض سعر الآن</span>
                  <ArrowLeft className="w-4 h-4" />
                </Link>
                <Link
                  href="/سابقة-الاعمال/"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold transition-colors min-h-[44px]"
                >
                  <span>شاهد سابقة أعمالنا</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {OFFICIAL_CLOSING_POINTS.map((pt) => (
                <div
                  key={pt.title}
                  className="p-4 rounded-2xl bg-white/[0.05] border border-white/10 space-y-1.5"
                >
                  <p className="text-sm font-extrabold text-white flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#e11d35] shrink-0 mt-0.5" />
                    <span>{pt.title}</span>
                  </p>
                  <p className="text-xs text-zinc-300 leading-relaxed">{pt.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
