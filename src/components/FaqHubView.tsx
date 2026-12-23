import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { FAQ_ITEMS } from "@/data/kayan-data";
import ServicesFaqAccordion, { FaqEntry } from "@/components/ServicesFaqAccordion";
import { WEB_FAQS } from "@/components/WebDesignServiceView";
import { ECOMMERCE_FAQS } from "@/components/EcommerceServiceView";
import { SEO_FAQS } from "@/components/SeoServiceView";
import { APP_FAQS } from "@/components/MobileAppsServiceView";
import { MARKETING_FAQS } from "@/components/MarketingServiceView";
import { BRAND_FAQS } from "@/components/BrandingServiceView";
import { ERP_FAQS } from "@/components/ErpCrmServiceView";
import { HOSTING_FAQS } from "@/components/HostingServiceView";

interface FaqCategory {
  id: string;
  title: string;
  desc: string;
  href?: string;
  items: FaqEntry[];
}

const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "general",
    title: "أسئلة عامة",
    desc: "أهم الأسئلة المتكررة حول العمل مع كيان ميديا وتصميم المواقع والتهيئة لمحركات البحث.",
    items: FAQ_ITEMS,
  },
  {
    id: "web-design",
    title: "تصميم وتطوير المواقع",
    desc: "التكلفة، مدة التنفيذ، التوافق مع الجوال والسيو، والأمان.",
    href: "/تصميم-مواقع-أنترنت/",
    items: WEB_FAQS,
  },
  {
    id: "ecommerce",
    title: "المتاجر الإلكترونية",
    desc: "بوابات الدفع، شركات الشحن، مدة التنفيذ، وإدارة المخزون والطلبات.",
    href: "/المتاجر-الالكترونيه/",
    items: ECOMMERCE_FAQS,
  },
  {
    id: "seo",
    title: "تحسين محركات البحث (SEO)",
    desc: "خدمات السيو، السرعة والهاتف، الروابط المؤرشفة، والنتائج المتوقعة بشفافية.",
    href: "/تحسين-محركات-البحث-seo/",
    items: SEO_FAQS,
  },
  {
    id: "mobile-apps",
    title: "برمجة تطبيقات الموبايل",
    desc: "مكونات التطبيق، لوحة التحكم والإشعارات، الأنواع، ومدة التنفيذ.",
    href: "/برمجة-التطبيقات/",
    items: APP_FAQS,
  },
  {
    id: "marketing",
    title: "التسويق الإلكتروني",
    desc: "الخدمات والمنصات الإعلانية، قياس النتائج، وملاءمة الحملات للأنشطة.",
    href: "/التسويق-الالكتروني-2/",
    items: MARKETING_FAQS,
  },
  {
    id: "branding",
    title: "تصميم الهويات التجارية",
    desc: "مكونات حزمة الهوية، التكلفة، والجاهزية للطباعة.",
    href: "/تصميم-الهويات-التجارية/",
    items: BRAND_FAQS,
  },
  {
    id: "erp-crm",
    title: "أنظمة ERP و CRM",
    desc: "الفرق بين ERP و CRM، التخصيص، التكامل، ومدة التنفيذ.",
    href: "/أنظمة-erp-و-crm/",
    items: ERP_FAQS,
  },
  {
    id: "hosting-support",
    title: "الاستضافة والدعم الفني",
    desc: "الاستضافة ونقل المواقع، SSL والنسخ الاحتياطي، ووردبريس، والدعم بعد التسليم.",
    href: "/استضافة-مواقع-ودعم-فني/",
    items: HOSTING_FAQS,
  },
];

const TOTAL_QUESTIONS = FAQ_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0);

export default function FaqHubView() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_CATEGORIES.flatMap((cat) =>
      cat.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      }))
    ),
  };

  return (
    <section className="py-14 sm:py-20 bg-[#f5f5f7]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="space-y-4">
          <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
            <span className="w-8 h-[2px] bg-[#b51226]" />
            مكتبة الإجابات
          </p>
          <h2 className="text-2xl sm:text-4xl font-black text-[#070708] flex items-center gap-2.5">
            <BookOpen className="w-7 h-7 text-[#e11d35]" />
            الأسئلة الشائعة ({TOTAL_QUESTIONS} سؤالاً)
          </h2>
          <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
            إجابات مباشرة وشفافة عن كل خدمات كيان ميديا، مقسمة حسب الخدمة لتصل إلى ما تحتاجه بسرعة.
          </p>
        </div>

        {/* Category jump links */}
        <nav aria-label="أقسام الأسئلة الشائعة" className="flex flex-wrap gap-2">
          {FAQ_CATEGORIES.map((cat) => (
            <a
              key={cat.id}
              href={`#faq-${cat.id}`}
              className="px-4 py-2.5 rounded-xl bg-white border border-black/10 hover:border-[#e11d35] text-xs sm:text-sm font-bold text-[#070708] hover:text-[#b51226] transition-colors min-h-[44px] inline-flex items-center"
            >
              {cat.title}
            </a>
          ))}
        </nav>

        {/* Full FAQ grouped by service */}
        <div className="space-y-10">
          {FAQ_CATEGORIES.map((cat) => (
            <section
              key={cat.id}
              id={`faq-${cat.id}`}
              aria-labelledby={`faq-${cat.id}-title`}
              className="rounded-3xl bg-white border border-black/10 p-5 sm:p-8 space-y-6 scroll-mt-28"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1.5">
                  <h2 id={`faq-${cat.id}-title`} className="text-xl sm:text-2xl font-black text-[#070708]">
                    {cat.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-600">{cat.desc}</p>
                </div>
                {cat.href && (
                  <Link
                    href={cat.href}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#070708] hover:text-[#b51226] min-h-[44px] py-2 shrink-0"
                  >
                    <span>صفحة الخدمة</span>
                    <ArrowLeft className="w-4 h-4 text-[#e11d35]" />
                  </Link>
                )}
              </div>
              <ServicesFaqAccordion items={cat.items} idPrefix={`faq-${cat.id}`} />
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
