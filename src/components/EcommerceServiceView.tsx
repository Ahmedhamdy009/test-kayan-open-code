import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Truck,
} from "lucide-react";
import { KAYAN_BRAND, KAYAN_PROJECT_COUNT, PAYMENT_INTEGRATIONS } from "@/data/kayan-data";
import { getImgDims, getSrcSet } from "@/data/image-dims";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { PaymentLogoMark } from "@/components/PaymentLogos";
import ServicesFaqAccordion, { FaqEntry } from "@/components/ServicesFaqAccordion";

// Verified e-commerce features (from src/data/kayan-data.ts — zero invented claims)
const ECOMMERCE_FEATURES = [
  {
    icon: CreditCard,
    title: "ربط بوابات الدفع",
    desc: "نربط متجرك بأشهر بوابات الدفع المحلية والدولية مثل باي موب وماي فاتورة وسترايب وفوري وتمارا وتابي وغيرها، بما يناسب السوق المستهدف في مصر والسعودية والخليج.",
  },
  {
    icon: Truck,
    title: "ربط شركات الشحن",
    desc: "ربط شركات الشحن وحساب التوصيل تلقائياً، مع إشعارات واتساب لمتابعة الطلبات وتحديث حالة الشحن للعميل خطوة بخطوة.",
  },
  {
    icon: Smartphone,
    title: "تجربة شراء سريعة",
    desc: "متاجر إلكترونية مصممة لرفع معدل إتمام الشراء وتسهيل رحلة العميل من التصفح حتى الدفع، بواجهة سريعة ومتوافقة مع الهاتف.",
  },
  {
    icon: BarChart3,
    title: "إدارة المبيعات والعملاء",
    desc: "تحليلات مبيعات وكوبونات خصم ونظام عملاء، مع لوحة تحكم لإدارة المنتجات والمخزون والفواتير وتقارير مبيعات دقيقة.",
  },
];

// Verified store examples from the curated portfolio (un-cropped object-contain)
const ECOMMERCE_EXAMPLES = [
  {
    title: "مؤسسة المشكاة للنجف والفيرفورجيه",
    domain: "elmishkah.com",
    market: "مصر",
    image: "/images/projects/elmishkah.webp",
    liveUrl: "https://elmishkah.com/",
    detailPath: "/سابقة أعمالنا/مؤسسة-المشكاة-للنجف-والفيرفورجيه/",
  },
  {
    title: "المتخصصون للمفاتيح والأقفال الذكية",
    domain: "keyspecialist.shop",
    market: "السعودية",
    image: "/images/wp/capture-12-b7405640.webp",
    liveUrl: "https://keyspecialist.shop/",
    detailPath: "/سابقة أعمالنا/المتخصصون-للمفاتيح/",
  },
  {
    title: "متجر دكتور فاي — Dr. Phi",
    domain: "dr-phi.com",
    market: "مصر",
    image: "/images/wp/capture-5-e8343145.webp",
    liveUrl: "https://dr-phi.com/",
    detailPath: "/سابقة أعمالنا/متجر-dr-phi/",
  },
];

// Real store types we build (examples mapped to verified portfolio projects)
const STORE_TYPES = [
  {
    icon: ShoppingBag,
    title: "متاجر التجزئة والمنتجات",
    desc: "متجر لبيع المنتجات للعملاء الأفراد مع تصنيفات وسلة شراء ودفع إلكتروني وتوصيل — مثل مؤسسة المشكاة للنجف والفيرفورجيه ومتجر دكتور فاي.",
  },
  {
    icon: PackageCheck,
    title: "المتاجر المتخصصة",
    desc: "متجر يركز على فئة أو منتج محدد ويبني تجربة عرض وطلب سريعة — مثل المتخصصون للمفاتيح والأقفال الذكية.",
  },
  {
    icon: Truck,
    title: "متاجر الجملة والتوريد B2B",
    desc: "كتالوج ومنصة توريد للشركات والمشروعات مع طلبات جملة وتوريد — مثل اكستريم لمنتجات الفنادق ومؤسسة بشري جروب للتكييفات.",
  },
  {
    icon: BarChart3,
    title: "المتاجر متعددة الفئات",
    desc: "بنية متجر تستوعب آلاف المنتجات وتصنيفات متعددة وتقارير مبيعات — مثل منصة إن مصر دوت كوم ومتجر أوديو مصر.",
  },
];

// Special e-commerce execution steps (grounded in documented integrations & features)
const ECOMMERCE_STEPS = [
  {
    step: "01",
    title: "دراسة النشاط والكتالوج",
    desc: "نحدد فئات المنتجات وهويتك وبوابات الدفع المناسبة للسوق المستهدف في مصر أو السعودية أو الخليج.",
  },
  {
    step: "02",
    title: "هيكلة المتجر وتجربة الشراء",
    desc: "بناء التصنيفات وصفحات المنتجات والسلة والدفع بواجهة سريعة ومتوافقة مع الهاتف.",
  },
  {
    step: "03",
    title: "ربط الدفع والشحن والواتساب",
    desc: "ربط بوابات الدفع وشركات الشحن وحساب التوصيل تلقائياً وإشعارات واتساب لتحديث حالة الطلب.",
  },
  {
    step: "04",
    title: "اختبار رحلة الشراء والإطلاق",
    desc: "تجربة الطلب والدفع والتوصيل على الهاتف والكمبيوتر قبل إطلاق المتجر للعملاء.",
  },
  {
    step: "05",
    title: "متابعة المبيعات والتحسين",
    desc: "متابعة تحليلات المبيعات وسلوك العملاء وتحسين تجربة الشراء باستمرار.",
  },
];

// Verified e-commerce FAQs (zero prices, zero ranking guarantees)
export const ECOMMERCE_FAQS: FaqEntry[] = [
  {
    q: "هل يمكن ربط المتجر ببوابات الدفع وشركات الشحن في مصر والسعودية؟",
    a: "نعم، نربط متجرك بأشهر بوابات الدفع المحلية والدولية مثل باي موب وماي فاتورة وسترايب وفوري وتمارا وتابي، إضافةً إلى شركات الشحن وإشعارات واتساب.",
  },
  {
    q: "كم تستغرق مدة تنفيذ المتجر الإلكتروني؟",
    a: "تُحدد مدة المتاجر المتكاملة والتطبيقات والأنظمة المخصصة في عرض السعر حسب حجم المشروع والمميزات المطلوبة.",
  },
  {
    q: "هل يدعم المتجر الدفع الإلكتروني في مصر والسعودية والخليج؟",
    a: "نعم، نطور متاجر إلكترونية مدعومة بالدفع الإلكتروني في مصر والسعودية والخليج، مع ربط بوابات الدفع المحلية والدولية المناسبة لكل سوق.",
  },
  {
    q: "هل يمكن إدارة المخزون والكوبونات والعملاء من لوحة التحكم؟",
    a: "نعم، يشمل المتجر تحليلات مبيعات وكوبونات خصم ونظام عملاء، مع ربط شركات الشحن وحساب التوصيل تلقائياً وإدارة المنتجات والمخزون والفواتير.",
  },
];

const RELATED_SERVICES = [
  { title: "تصميم وتطوير المواقع", href: "/تصميم-مواقع-أنترنت/", note: "موقع تعريفي أو مؤسسي يعكس هوية عملك" },
  { title: "تحسين محركات البحث (SEO)", href: "/تحسين-محركات-البحث-seo/", note: "ظهور أقوى وزيارات مستهدفة لمتجرك" },
  { title: "الاستضافة والدعم الفني", href: "/استضافة-مواقع-ودعم-فني/", note: "استقرار وحماية ونسخ احتياطي" },
  { title: "سابقة الأعمال", href: "/سابقة-الاعمال/", note: `استعرض ${KAYAN_PROJECT_COUNT} مشروعاً حقيقياً` },
];

export default function EcommerceServiceView() {
  return (
    <>
      {/* 1. Intro Narrative + Store Components Checklist */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              في كيان ميديا للمتاجر الإلكترونية
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-[1.28]">
              متجر إلكتروني مصمم لرفع معدل إتمام الشراء وتسهيل رحلة العميل من التصفح حتى الدفع
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              نطور متاجر إلكترونية مصممة لرفع معدل إتمام الشراء وتسهيل رحلة العميل من التصفح حتى
              الدفع، مع دعم الدفع الإلكتروني في مصر والسعودية والخليج وتقارير مبيعات دقيقة. متاجرنا
              جاهزة للبيع بربط كامل مع بوابات الدفع وشركات الشحن وإدارة المخزون.
            </p>
            <p className="text-sm sm:text-base text-[#070708] font-semibold leading-[1.9]">
              في كيان ميديا نبني المتجر حول نشاطك وجمهورك: واجهة سريعة ومتوافقة مع الهاتف، مع ربط
              إشعارات واتساب وشركات الشحن، ولوحة تحكم واضحة تمكنك من إدارة المنتجات والطلبات
              بنفسك.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                  "مرحباً كيان ميديا، أرغب في طلب عرض سعر لتصميم متجر إلكتروني."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white text-sm font-bold transition-colors min-h-[44px]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>اطلب متجرك الآن</span>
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

          {/* Store Components Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#070708] text-white p-6 sm:p-8 border border-white/10 shadow-xl space-y-5">
              <div className="space-y-1 border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff8a98]">
                  <ShoppingBag className="w-3.5 h-3.5 text-[#e11d35]" />
                  كل ما يحتاجه متجرك
                </span>
                <h3 className="text-xl font-black text-white">مكونات المتجر الإلكتروني</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "ربط بوابات الدفع المحلية والدولية",
                  "ربط شركات الشحن وحساب التوصيل تلقائياً",
                  "إشعارات واتساب لتحديث حالة الطلبات",
                  "تحليلات مبيعات وكوبونات خصم ونظام عملاء",
                  "إدارة المنتجات والمخزون والفواتير",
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
                <span>متجر سريع ومتوافق مع جميع الأجهزة، وجاهز للربط مع أنظمة الشحن والدفع.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. What You Get (Porcelain Band) */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              ماذا ستحصل عليه؟
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              ماذا ستحصل عليه في خدمة المتاجر الإلكترونية؟
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
              كل ما يحتاجه متجرك للبيع أونلاين: دفع إلكتروني موثوق، شحن مترابط، وتجربة شراء سريعة
              على الهاتف مع تقارير مبيعات تساعدك على اتخاذ القرار.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ECOMMERCE_FEATURES.map((feat) => {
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

      {/* 3. Store Types (White Band) */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-2.5">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              ماذا نقدم لك؟
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              أنواع المتاجر الإلكترونية التي ننفذها
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STORE_TYPES.map((type) => {
              const Icon = type.icon;
              return (
                <article
                  key={type.title}
                  className="p-7 rounded-3xl bg-[#f6f6f8] border border-black/10 hover:border-[#e11d35]/60 transition-all space-y-4"
                >
                  <span className="w-12 h-12 rounded-2xl bg-[#e11d35]/10 text-[#b51226] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#070708]">{type.title}</h3>
                  <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">{type.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. E-commerce Specific Steps (Porcelain Band) */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              خطوات واضحة
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              خطوات خاصة بتنفيذ المتجر الإلكتروني
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
              مسار عملي من دراسة الكتالوج حتى متابعة المبيعات، مع ربط الدفع والشحن وإشعارات واتساب.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {ECOMMERCE_STEPS.map((st) => (
              <li
                key={st.step}
                className="p-5 rounded-2xl bg-white border border-black/10 space-y-3 flex flex-col"
              >
                <span className="w-10 h-10 rounded-xl bg-[#070708] text-white font-mono font-black text-sm flex items-center justify-center">
                  {st.step}
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-[#070708] leading-snug">
                  {st.title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">{st.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Payment Gateways & Shipping Integration (Dark Band) */}
      <section className="py-14 sm:py-20 bg-[#070708] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#e11d35]" />
              مدفوعات وشحن جاهز للربط
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
              بوابات الدفع وشركات الشحن
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-[1.9]">
              نربط متجرك بأشهر بوابات الدفع المحلية والدولية حسب السوق المستهدف في مصر والسعودية
              والخليج، مع ربط شركات الشحن وحساب التوصيل تلقائياً وإشعارات واتساب.
            </p>
            <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-5 space-y-2">
              <p className="text-sm font-extrabold text-white flex items-center gap-2">
                <PackageCheck className="w-4 h-4 text-[#e11d35]" />
                الشحن والتوصيل
              </p>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                ربط شركات الشحن وحساب التوصيل تلقائياً مع إشعارات واتساب لتحديث حالة الطلب.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#111116] border border-white/10 p-5 sm:p-7">
              <p className="text-xs font-bold text-zinc-400 mb-4">
                بوابات دفع يمكن ربطها بالمتجر — حسب السوق
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {PAYMENT_INTEGRATIONS.map((name) => (
                  <div
                    key={name}
                    className="flex items-center justify-center rounded-xl bg-white px-3 py-4 min-h-[68px] border border-white/10"
                  >
                    <PaymentLogoMark name={name} size="lg" />
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-zinc-400 mt-4 leading-relaxed">
                تُحدد البوابات المناسبة لكل مشروع حسب السوق المستهدف ونشاط المتجر.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Real Live Store Examples (Dark Band — Un-cropped object-contain) */}
      <section className="py-14 sm:py-20 bg-[#0b0b0f] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2 mb-2">
                <span className="w-8 h-[2px] bg-[#e11d35]" />
                نماذج حقيقية من أعمالنا
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                متاجر إلكترونية نفذناها لعملائنا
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
            {ECOMMERCE_EXAMPLES.map((ex) => {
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

      {/* 5. Official E-commerce FAQs (All in SSR HTML) */}
      <section className="py-14 sm:py-16 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-2">
                <span className="w-8 h-[2px] bg-[#b51226]" />
                إجابات واضحة
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#070708]">
                أسئلة شائعة حول المتاجر الإلكترونية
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
          <ServicesFaqAccordion items={ECOMMERCE_FAQS} />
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
