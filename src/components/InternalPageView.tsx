import Link from "next/link";
import {
  ArrowLeft,
  Phone,
  CheckCircle2,
  Briefcase,
  Layers,
  ExternalLink,
  BookOpen,
} from "lucide-react";
import {
  KAYAN_BRAND,
  METHODOLOGY_STEPS,
  ServiceItem,
} from "@/data/kayan-data";
import portfolioMedia from "@/data/portfolio-media.json";
import portfolioDetailsData from "@/data/portfolio-details.json";
import { getImgDims } from "@/data/image-dims";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import InternalHero from "@/components/InternalHero";
import AboutPageView from "@/components/AboutPageView";
import ServicesHubView from "@/components/ServicesHubView";
import WebDesignServiceView from "@/components/WebDesignServiceView";
import EcommerceServiceView from "@/components/EcommerceServiceView";
import SeoServiceView from "@/components/SeoServiceView";
import MobileAppsServiceView from "@/components/MobileAppsServiceView";
import MarketingServiceView from "@/components/MarketingServiceView";
import BrandingServiceView from "@/components/BrandingServiceView";
import ErpCrmServiceView from "@/components/ErpCrmServiceView";
import HostingServiceView from "@/components/HostingServiceView";
import BlogHubView from "@/components/BlogHubView";
import PrivacyPolicyView from "@/components/PrivacyPolicyView";
import { POST_FEATURED_IMAGES } from "@/data/post-featured-images";
import ContactSection from "@/components/ContactSection";
import QuoteBuilder from "@/components/QuoteBuilder";
import OffersPageView from "@/components/OffersPageView";
import FaqHubView from "@/components/FaqHubView";
import PortfolioGalleryV2 from "@/components/PortfolioGalleryV2";
import IntroSitesServiceView from "@/components/IntroSitesServiceView";
import WebDesignEgyptView from "@/components/WebDesignEgyptView";

interface PortfolioDetails {
  sector: string;
  market: string;
  scope: string;
  highlight: string;
  featured?: boolean;
}

const PORTFOLIO_DETAILS = portfolioDetailsData as Record<string, PortfolioDetails>;

interface InternalPageProps {
  slugPath: string;
  pageKind: "service" | "about" | "services-hub" | "portfolio-hub" | "portfolio-item" | "blog-hub" | "contact" | "faq" | "quote" | "post" | "privacy" | "offers" | "intro-sites" | "web-design-egypt" | "preserved-page";
  title: string;
  matchedService?: ServiceItem;
  wpHtml?: string;
  wpExcerpt?: string;
  wpWordCount?: number;
  blogPage?: number;
}

export default function InternalPageView({
  slugPath,
  pageKind,
  title,
  matchedService,
  wpHtml,
  wpExcerpt,
  wpWordCount,
  blogPage,
}: InternalPageProps) {
  const readingMinutes = wpWordCount ? Math.max(1, Math.round(wpWordCount / 220)) : 0;
  const postSlug = slugPath.split("/").filter(Boolean).pop() || "";
  const postFeaturedImage =
    pageKind === "post" ? POST_FEATURED_IMAGES[postSlug] : undefined;
  const portfolioDetails =
    pageKind === "portfolio-item" ? PORTFOLIO_DETAILS[slugPath] : undefined;
  const heroSubtitle = matchedService
    ? matchedService.fullDesc
    : wpExcerpt && wpExcerpt.length > 20
    ? wpExcerpt.slice(0, 220)
    : pageKind === "about"
    ? "نعمل على تقديم حلول رقمية متكاملة في تصميم المواقع والتطبيقات وتحسين محركات البحث للشركات والمؤسسات في مصر والسعودية منذ 2008."
    : pageKind === "services-hub"
    ? "استعرض خدمات كيان ميديا المتكاملة في تصميم المواقع والمتاجر والتطبيقات وتحسين محركات البحث والتسويق والأنظمة المؤسسية."
    : pageKind === "portfolio-hub"
    ? "استعرض سجل كيان ميديا الكامل من المشاريع المنفذة في مصر والسعودية وأوروبا عبر قطاعات الأعمال المتنوعة."
    : pageKind === "blog-hub"
    ? "مكتبة كيان ميديا المعرفية التي تضم مقالات متخصصة في تصميم المواقع وتحسين محركات البحث والتسويق الإلكتروني."
    : pageKind === "faq"
    ? "إجابات واضحة ومباشرة لأكثر الأسئلة شيوعاً حول التصميم، السيو، التكلفة، المواعيد، والاستضافة والدعم الفني."
    : pageKind === "quote"
    ? "حدّد متطلبات مشروعك في خطوات بسيطة لنجهّز لك عرض سعر واضح وخطة تنفيذ تناسب نشاطك."
    : pageKind === "contact"
    ? "املأ النموذج أدناه أو تواصل مباشرةً مع أقرب فرع في مدينة نصر أو المعادي — نسعد بالرد عليك خلال ساعات العمل الرسمية: السبت – الخميس من 9:00 صباحاً حتى 6:00 مساءً."
    : pageKind === "portfolio-item"
    ? portfolioDetails?.scope ||
      "تفاصيل مشروع نفذته شركة كيان ميديا وفق معايير التصميم المخصص وسرعة التحميل وتهيئة محركات البحث."
    : pageKind === "privacy"
    ? "تعرّف على كيفية جمع بياناتك واستخدامها وحمايتها في موقع كيان ميديا، وحقوقك في تعديلها أو حذفها."
    : pageKind === "intro-sites"
    ? "مواقع تعريفية احترافية تعرّف بنشاطك وخدماتك وتقود الزائر للتواصل — تصميم متجاوب وسريع وتهيئة لمحركات البحث وإدارة محتوى مرنة."
    : "محتوى ومعلومات رسمية من كيان ميديا لمساعدتك على اتخاذ القرار الرقمي الأنسب لنشاطك التجاري.";

  return (
    <>
      {pageKind !== "web-design-egypt" && (
      <InternalHero
        title={title}
        breadcrumbLabel={
          pageKind === "about" ? "من نحن" : pageKind === "services-hub" ? "خدماتنا" : title
        }
        subtitle={
          pageKind === "about"
            ? "نهتم بتغيير مفهوم تصميم المواقع وبرمجتها من خلال حلول احترافية وتقنيات حديثة، مع دعم فني حقيقي منذ عام 2008."
            : pageKind === "services-hub"
            ? "مجموعة شاملة من الخدمات الرقمية لتصميم المواقع والمتاجر والتطبيقات وتحسين محركات البحث والتسويق في مصر والسعودية."
            : matchedService?.id === "web-design"
            ? "في كيان ميديا، نحن متخصصون في تقديم خدمات تصميم مواقع الإنترنت التي تمنحك حضوراً رقمياً قوياً يعكس هوية علامتك التجارية بفعالية."
            : matchedService?.id === "ecommerce"
            ? "متاجر إلكترونية سريعة ومتوافقة مع الهاتف، مربوطة ببوابات الدفع وشركات الشحن، ومصممة لرفع معدل إتمام الشراء."
            : matchedService?.id === "seo"
            ? "حلول متكاملة لتحسين ظهور موقعك على محركات البحث وزيادة الزيارات المستهدفة، بمنهجية واضحة وتقارير أداء شفافة."
            : matchedService?.id === "mobile-apps"
            ? "نحوّل فكرتك إلى تطبيق جوال عملي ومستقر يشمل واجهة العميل ولوحة الإدارة الكاملة ونظام الإشعارات الفورية والمدفوعات الإلكترونية."
            : matchedService?.id === "marketing"
            ? "ندير حملاتك التسويقية على جوجل ومنصات التواصل الاجتماعي بمنهجية قائمة على الأرقام، لتحويل الميزانية إلى مبيعات قابلة للقياس."
            : matchedService?.id === "branding"
            ? "نصمم هوية بصرية احترافية متسقة من الشعار والألوان والخطوط حتى دليل الاستخدام الكامل ومطبوعات الشركة وملف التعريف."
            : matchedService?.id === "erp-crm"
            ? "أنظمة تشغيل داخلية للشركات والمؤسسات تربط المبيعات والمحاسبة والموارد البشرية وخدمة العملاء في منصة واحدة واضحة."
            : matchedService?.id === "hosting-support"
            ? "نحافظ على عمل موقعك أو متجرك بأعلى كفاءة وأمان على مدار الساعة، مع نسخ احتياطي دوري وتحديثات أمنية ودعم فني متواصل."
            : heroSubtitle
        }
        whatsappContext={title}
        showCtas={pageKind !== "contact"}
        metaLine={
          pageKind === "post" && readingMinutes > 0
            ? `مدة القراءة التقديرية: ${readingMinutes} دقيقة • ${wpWordCount?.toLocaleString("en-US")} كلمة`
            : undefined
        }
      />
      )}

      {/* Specialized Body per kind */}
      {pageKind === "web-design-egypt" && <WebDesignEgyptView />}
      {pageKind === "service" && matchedService?.id === "web-design" && <WebDesignServiceView />}
      {pageKind === "service" && matchedService?.id === "ecommerce" && <EcommerceServiceView />}
      {pageKind === "service" && matchedService?.id === "seo" && <SeoServiceView />}
      {pageKind === "service" && matchedService?.id === "mobile-apps" && <MobileAppsServiceView />}
      {pageKind === "service" && matchedService?.id === "marketing" && <MarketingServiceView />}
      {pageKind === "service" && matchedService?.id === "branding" && <BrandingServiceView />}
      {pageKind === "service" && matchedService?.id === "erp-crm" && <ErpCrmServiceView />}
      {pageKind === "service" && matchedService?.id === "hosting-support" && <HostingServiceView />}

      {pageKind === "service" &&
        matchedService &&
        ![
          "web-design",
          "ecommerce",
          "seo",
          "mobile-apps",
          "marketing",
          "branding",
          "erp-crm",
          "hosting-support",
        ].includes(matchedService.id) && (
        <section className="py-16 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0a0a0b]">
                ماذا ستحصل عليه في خدمة {matchedService.title}؟
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {matchedService.features.map((feat) => (
                  <div
                    key={feat}
                    className="p-5 rounded-2xl bg-[#f5f5f7] border border-zinc-200 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#e11d35] shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-[#0a0a0b] leading-relaxed">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-4">
                <h3 className="text-xl font-extrabold text-[#0a0a0b] mb-4">خطوات التنفيذ</h3>
                <div className="space-y-3">
                  {METHODOLOGY_STEPS.map((st) => (
                    <div
                      key={st.step}
                      className="flex items-start gap-4 p-4 rounded-2xl border border-zinc-200 bg-white"
                    >
                      <span className="font-mono font-black text-[#e11d35] text-lg shrink-0">
                        {st.step}
                      </span>
                      <div>
                        <p className="font-bold text-[#0a0a0b] text-sm">{st.title}</p>
                        <p className="text-xs text-zinc-600 mt-1">{st.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#0a0a0b] text-white rounded-3xl p-7 sticky top-32 space-y-5">
                <p className="text-xs font-bold text-[#ff6b7d]">جاهز لبدء مشروعك؟</p>
                <h3 className="text-2xl font-extrabold leading-snug">
                  احصل على عرض سعر مخصص لخدمة {matchedService.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  فريق كيان ميديا متاح للإجابة عن جميع أسئلتك وتقديم خطة زمنية وتقدير تكلفة واضح.
                </p>
                <a
                  href={`tel:${KAYAN_BRAND.phone}`}
                  className="w-full py-3.5 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  اتصل: <span dir="ltr">{KAYAN_BRAND.phone}</span>
                </a>
                <a
                  href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                    `مرحباً، أرغب في عرض سعر لخدمة: ${matchedService.title}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  أرسل سؤالك عبر واتساب
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {pageKind === "services-hub" && <ServicesHubView />}

      {pageKind === "about" && <AboutPageView />}

      {pageKind === "portfolio-hub" && (
        <>
          <PortfolioGalleryV2 />
          <section className="py-16 bg-[#f6f6f8] border-t border-black/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-2xl sm:text-3xl font-black text-[#070708] mb-8 flex items-center gap-2.5">
                <Briefcase className="w-6 h-6 text-[#e11d35]" />
                أرشيف المشاريع الكامل ({portfolioMedia.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {portfolioMedia.map((item) => (
                  <article
                    key={item.path}
                    className="rounded-2xl bg-white border border-black/10 overflow-hidden hover:border-[#e11d35] transition-all flex flex-col group"
                  >
                    {item.image && (
                      <div className="aspect-[16/10] bg-black overflow-hidden border-b border-black/10">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    )}
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <h3 className="font-extrabold text-sm text-[#070708] line-clamp-1">
                        {item.title}
                      </h3>
                      <div className="flex items-center justify-between text-xs font-bold pt-2 border-t border-black/5">
                        <Link
                          href={`/${item.path}/`}
                          className="text-[#070708] hover:text-[#e11d35] inline-flex items-center gap-1"
                        >
                          التفاصيل
                          <ArrowLeft className="w-3.5 h-3.5 text-[#e11d35]" />
                        </Link>
                        {item.liveUrl && (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-zinc-500 hover:text-[#070708] inline-flex items-center gap-1"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            زيارة
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {pageKind === "blog-hub" && <BlogHubView page={blogPage || 1} />}

      {pageKind === "privacy" && <PrivacyPolicyView />}

      {pageKind === "faq" && <FaqHubView />}

      {pageKind === "offers" && <OffersPageView />}

      {pageKind === "quote" && <QuoteBuilder />}

      {pageKind === "intro-sites" && <IntroSitesServiceView />}

      {(pageKind === "portfolio-item" || pageKind === "post" || pageKind === "preserved-page") && (() => {
        const mediaItem =
          pageKind === "portfolio-item"
            ? portfolioMedia.find((m) => m.path === slugPath)
            : undefined;
        return (
          <section className="py-16 sm:py-20 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
              {mediaItem?.image && (
                <div className="space-y-3">
                  <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
                    <span className="w-8 h-[2px] bg-[#b51226]" />
                    معاينة المشروع
                  </p>
                  <div className="rounded-2xl overflow-hidden bg-[#070708] p-3 sm:p-4 border border-black/15 shadow-2xl">
                    <div className="rounded-xl overflow-hidden border border-white/10">
                      <div className="h-9 px-4 bg-[#15151a] flex items-center justify-between text-xs text-zinc-400">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#e11d35]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                          <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                        </div>
                        <span dir="ltr" className="font-mono truncate max-w-[280px]">
                          {mediaItem.liveUrl || "kayanmedia.com"}
                        </span>
                        {mediaItem.liveUrl ? (
                          <a
                            href={mediaItem.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white hover:text-[#e11d35] inline-flex items-center gap-1 font-bold"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            فتح
                          </a>
                        ) : (
                          <span />
                        )}
                      </div>
                      <img
                        src={mediaItem.image}
                        alt={`لقطة من موقع ${title}`}
                        width={getImgDims(mediaItem.image).width}
                        height={getImgDims(mediaItem.image).height}
                        loading="eager"
                        decoding="async"
                        className="w-full h-auto max-h-[640px] object-contain bg-black"
                      />
                    </div>
                  </div>
                </div>
              )}

              {pageKind === "portfolio-item" && portfolioDetails && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {portfolioDetails.sector && (
                      <div className="p-5 rounded-2xl bg-[#f6f6f8] border border-black/10">
                        <span className="text-xs font-extrabold text-[#b51226]">القطاع</span>
                        <p className="mt-1 text-base font-extrabold text-[#070708]">
                          {portfolioDetails.sector}
                        </p>
                      </div>
                    )}
                    {portfolioDetails.market && (
                      <div className="p-5 rounded-2xl bg-[#f6f6f8] border border-black/10">
                        <span className="text-xs font-extrabold text-[#b51226]">السوق</span>
                        <p className="mt-1 text-base font-extrabold text-[#070708]">
                          {portfolioDetails.market}
                        </p>
                      </div>
                    )}
                    {portfolioDetails.scope && (
                      <div className="p-5 rounded-2xl bg-[#f6f6f8] border border-black/10">
                        <span className="text-xs font-extrabold text-[#b51226]">نطاق العمل</span>
                        <p className="mt-1 text-base font-extrabold text-[#070708] leading-snug">
                          {portfolioDetails.scope}
                        </p>
                      </div>
                    )}
                  </div>
                  {portfolioDetails.highlight && (
                    <div className="p-6 rounded-2xl bg-[#070708] text-white border border-white/10">
                      <span className="text-xs font-extrabold text-[#ff8a98]">
                        أبرز ما يميز المشروع
                      </span>
                      <p className="mt-2 text-base sm:text-lg font-extrabold leading-relaxed">
                        {portfolioDetails.highlight}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {postFeaturedImage && (
                <figure className="rounded-2xl overflow-hidden border border-black/10 bg-white shadow-sm">
                  <img
                    src={postFeaturedImage.src}
                    width={postFeaturedImage.width}
                    height={postFeaturedImage.height}
                    alt={postFeaturedImage.alt}
                    fetchPriority="high"
                    className="w-full h-auto object-contain"
                  />
                </figure>
              )}

              {wpHtml ? (
                <article
                  className="bg-white border border-black/10 rounded-2xl p-6 sm:p-10 shadow-sm wp-prose"
                  dangerouslySetInnerHTML={{ __html: wpHtml }}
                />
              ) : (
                <div className="p-7 sm:p-9 rounded-2xl bg-[#f6f6f8] border border-black/10 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#c81228]">
                    <Layers className="w-4 h-4" />
                    {pageKind === "portfolio-item"
                      ? "مشروع رسمي ضمن سابقة أعمال كيان ميديا"
                      : pageKind === "post"
                      ? "مقال ضمن المكتبة المعرفية لكيان ميديا"
                      : "صفحة رسمية من موقع كيان ميديا"}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#070708]">{title}</h2>
                  <p className="text-zinc-700 leading-relaxed text-sm sm:text-base">
                    {heroSubtitle}
                  </p>
                </div>
              )}

              {slugPath === "web-design-company-in-egypt" && (
                <aside className="rounded-2xl border border-black/10 bg-[#f6f6f8] p-6 sm:p-8 space-y-4">
                  <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
                    <span className="w-8 h-[2px] bg-[#b51226]" />
                    روابط ذات صلة
                  </p>
                  <h2 className="text-xl sm:text-2xl font-black text-[#070708] leading-snug">
                    هل تبحث عن خدمة تصميم المواقع بشكل عام؟
                  </h2>
                  <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                    هذه الصفحة مخصصة للسوق المصري ودليل اختيار شركة تصميم مواقع في مصر. للتعرف على
                    الخدمة بشكل شامل راجع صفحة{" "}
                    <Link
                      href="/تصميم-مواقع-أنترنت/"
                      className="font-extrabold text-[#b51226] hover:underline"
                    >
                      تصميم وتطوير المواقع الإلكترونية
                    </Link>
                    ، وتصفّح{" "}
                    <Link
                      href="/سابقة-الاعمال/"
                      className="font-extrabold text-[#b51226] hover:underline"
                    >
                      سابقة أعمال كيان ميديا
                    </Link>
                    ، واقرأ أيضاً{" "}
                    <Link
                      href="/كيف-تختار-شركة-تصميم-مواقع؟-دليل-كامل-2026/"
                      className="font-extrabold text-[#b51226] hover:underline"
                    >
                      كيف تختار شركة تصميم مواقع؟ دليل كامل 2026
                    </Link>{" "}
                    و
                    <Link
                      href="/أفضل-شركات-تصميم-المواقع-في-مصر/"
                      className="font-extrabold text-[#b51226] hover:underline"
                    >
                      أفضل شركات تصميم المواقع في مصر
                    </Link>
                    .
                  </p>
                </aside>
              )}

              <div className="p-6 sm:p-8 rounded-2xl bg-[#070708] text-white flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-black">هل لديك استفسار حول «{title}»؟</h3>
                  <p className="text-xs sm:text-sm text-zinc-300 mt-1">
                    تواصل مع فريق كيان ميديا مباشرةً — نسعد بالرد عليك خلال ساعات العمل الرسمية: السبت – الخميس من 9:00 صباحاً حتى 6:00 مساءً.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  {mediaItem?.liveUrl && (
                    <a
                      href={mediaItem.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 rounded-xl bg-white hover:bg-zinc-200 text-[#070708] text-sm font-extrabold inline-flex items-center gap-2 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      زيارة الموقع الحي
                    </a>
                  )}
                  <a
                    href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                      `مرحباً كيان ميديا، أريد الاستفسار عن: ${title}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white text-sm font-bold inline-flex items-center gap-2 transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    تواصل عبر واتساب
                  </a>
                </div>
              </div>
            </div>
          </section>
        );
      })()}

      {/* Always end with crisp contact section (once per page) */}
      {pageKind !== "quote" && (
        <ContactSection
          titleLead={pageKind === "web-design-egypt" ? "جاهز تبدأ موقعك؟" : undefined}
          titleHighlight={pageKind === "web-design-egypt" ? "" : undefined}
          intro={
            pageKind === "web-design-egypt"
              ? "أرسل لنا نشاطك وما تحتاجه، ونرد عليك بخطة وعرض سعر. لمزيد من المعلومات والاستفسارات يرجى التواصل معنا — نسعد بالرد عليك خلال ساعات العمل الرسمية: السبت – الخميس من 9:00 صباحاً حتى 6:00 مساءً."
              : undefined
          }
        />
      )}
    </>
  );
}
