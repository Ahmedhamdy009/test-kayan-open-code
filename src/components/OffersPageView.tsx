import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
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
import { KAYAN_BRAND } from "@/data/kayan-data";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

interface OfferItem {
  title: string;
  tagline: string;
  serviceHref: string;
  serviceLabel: string;
  items: string[];
}

const OFFERS: OfferItem[] = [
  {
    title: "عرض تصميم موقع تعريفي احترافي",
    tagline: "حضور رقمي مؤسسي يعكس هوية نشاطك ويحوّل الزوار إلى عملاء.",
    serviceHref: "/تصميم-مواقع-أنترنت/",
    serviceLabel: "تفاصيل خدمة تصميم المواقع",
    items: [
      "تصميم مخصص لهوية نشاطك وجمهورك (وليس قالباً جاهزاً)",
      "توافق كامل مع الجوال وجميع الشاشات وسرعة تحميل عالية",
      "تهيئة تقنية أساسية لمحركات البحث وبنية بيانات منظمة",
      "لوحة تحكم مرنة لإدارة المحتوى والصور",
      "شهادة SSL وحماية ونسخ احتياطي دوري",
      "ربط واتساب ونماذج التواصل ودعم فني بعد الإطلاق",
    ],
  },
  {
    title: "عرض إطلاق متجر إلكتروني متكامل",
    tagline: "متجر جاهز للبيع أونلاين بتجربة شراء سريعة وربط كامل بالدفع والشحن.",
    serviceHref: "/المتاجر-الالكترونيه/",
    serviceLabel: "تفاصيل خدمة المتاجر الإلكترونية",
    items: [
      "واجهة متجر سريعة ومتوافقة مع الهاتف ورفع معدل إتمام الشراء",
      "ربط بوابات الدفع المحلية والدولية المناسبة لكل سوق",
      "ربط شركات الشحن وحساب التوصيل تلقائياً",
      "إشعارات واتساب لتحديث حالة الطلبات للعميل",
      "إدارة المنتجات والمخزون والفواتير وكوبونات الخصم",
      "تحليلات مبيعات وتقارير دقيقة من لوحة التحكم",
    ],
  },
  {
    title: "عرض تهيئة السيو والنمو المستدام",
    tagline: "خطة عمل واضحة لتحسين ظهور موقعك في محركات البحث خطوة بخطوة.",
    serviceHref: "/تحسين-محركات-البحث-seo/",
    serviceLabel: "تفاصيل خدمة تحسين محركات البحث",
    items: [
      "تدقيق تقني شامل وإصلاح أخطاء الأرشفة",
      "دراسة الكلمات البحثية ذات نية الشراء وخطة محتوى شهرية",
      "تحسين سرعة الموقع وتجربة الصفحة وبيانات المخطط",
      "تحسين الظهور المحلي وبناء روابط موثوقة",
      "تقارير أداء شفافة شهرية بالترتيب والزيارات",
    ],
  },
  {
    title: "عرض تصميم الهوية التجارية المتكاملة",
    tagline: "هوية بصرية متسقة ترسّخ علامتك التجارية في ذهن العميل من أول نظرة.",
    serviceHref: "/تصميم-الهويات-التجارية/",
    serviceLabel: "تفاصيل خدمة الهوية التجارية",
    items: [
      "تصميم شعار فريد ومعبّر عن مجال عملك",
      "دليل هوية كامل للألوان والخطوط والاستخدام",
      "تصميم ملف الشركة والعروض التقديمية",
      "مطبوعات الشركة والهوية المكتبية (كروت وبروشور وبنرات وأختام)",
      "توحيد المظهر عبر الموقع ومنصات التواصل الاجتماعي",
    ],
  },
  {
    title: "عرض برمجة تطبيق موبايل متكامل",
    tagline: "تطبيق عملي ومستقر لنظامي أندرويد وآيفون بواجهة عصرية ونظام إدارة كامل.",
    serviceHref: "/برمجة-التطبيقات/",
    serviceLabel: "تفاصيل خدمة برمجة التطبيقات",
    items: [
      "واجهة عميل سريعة ومتجاوبة مع تجربة استخدام مدروسة",
      "لوحة تحكم شاملة لإدارة الطلبات والمستخدمين والمحتوى",
      "إشعارات فورية وتتبع لحظي وخرائط تفاعلية حسب نوع التطبيق",
      "ربط المدفوعات الإلكترونية وواتساب والبريد",
      "النشر الرسمي على Google Play وApp Store",
      "دعم فني وتحديثات مستمرة بعد الإطلاق",
    ],
  },
  {
    title: "عرض نظام إدارة أعمال ERP / CRM",
    tagline: "منصة واحدة تربط المبيعات والعملاء والمخزون والفواتير داخل شركتك.",
    serviceHref: "/أنظمة-erp-و-crm/",
    serviceLabel: "تفاصيل خدمة أنظمة إدارة الأعمال",
    items: [
      "نظام CRM لمتابعة العملاء المحتملين والصفقات وعروض الأسعار",
      "تخصيص أنظمة ERP والمخزون والفواتير الإلكترونية",
      "صلاحيات متعددة وتقارير تنفيذية لحظية",
      "ربط النظام مع الموقع الإلكتروني والمتجر وواتساب الأعمال",
    ],
  },
  {
    title: "عرض الاستضافة السحابية والدعم الفني",
    tagline: "استقرار وأمان وسرعة لموقعك أو متجرك مع متابعة فنية مستمرة.",
    serviceHref: "/استضافة-مواقع-ودعم-فني/",
    serviceLabel: "تفاصيل خدمة الاستضافة والدعم الفني",
    items: [
      "سيرفرات سريعة بزمن تشغيل مرتفع واستقرار عالٍ",
      "شهادات أمان SSL وحماية من الهجمات والتحديثات الأمنية",
      "نسخ احتياطي تلقائي واستعادة سريعة",
      "فريق دعم فني متخصص ومتابعة دورية للصيانة",
    ],
  },
];

const OFFER_ICONS = [Globe, ShoppingBag, TrendingUp, Palette, Smartphone, Layers, ShieldCheck];

export default function OffersPageView() {
  return (
    <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="rounded-3xl bg-[#070708] text-white p-6 sm:p-9 border border-white/10 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#ff8a98]">
            <Sparkles className="w-4 h-4 text-[#e11d35]" />
            عروض كيان ميديا الموثقة
          </span>
          <h2 className="text-2xl sm:text-4xl font-black leading-tight">
            عروض حقيقية بمواصفات واضحة — بدون أسعار ثابتة أو خصومات غير موثقة
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-[1.9] max-w-4xl">
            كل عرض يمثل نطاق عمل فعلياً نقدمه في كيان ميديا ويُفصَّل حسب حجم مشروعك واحتياجك.
            لا ننشر أسعاراً ثابتة أو نسب خصم غير معتمدة؛ يصلك عرض سعر رسمي بعد مراجعة متطلبات
            مشروعك مباشرةً.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/طلب-عرض-سعر/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white text-sm font-extrabold transition-colors min-h-[44px]"
            >
              <span>اطلب عرض سعر مخصص</span>
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <Link
              href="/سابقة-الاعمال/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold transition-colors min-h-[44px]"
            >
              <span>تصفح المشاريع المنفذة</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OFFERS.map((offer, idx) => {
            const Icon = OFFER_ICONS[idx] || Sparkles;
            return (
              <article
                key={offer.title}
                className="rounded-3xl bg-white border border-black/10 hover:border-[#e11d35]/60 transition-all p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <span className="w-12 h-12 rounded-2xl bg-[#e11d35]/10 text-[#b51226] flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" />
                    </span>
                    <div>
                      <span className="text-xs font-extrabold text-[#b51226]">
                        عرض {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-[#070708] leading-snug mt-0.5">
                        {offer.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">{offer.tagline}</p>
                  <ul className="space-y-2.5">
                    {offer.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#070708] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#e11d35] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={offer.serviceHref}
                    className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#070708] hover:text-[#b51226] transition-colors min-h-[44px] py-2"
                  >
                    <span>{offer.serviceLabel}</span>
                    <ArrowLeft className="w-4 h-4 text-[#e11d35]" />
                  </Link>
                  <a
                    href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                      `مرحباً كيان ميديا، أرغب في طلب عرض لهذا النطاق: ${offer.title}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white text-xs sm:text-sm font-bold transition-colors min-h-[44px]"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>اطلب هذا العرض</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="rounded-3xl bg-white border border-black/10 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#b51226]">
              <Megaphone className="w-4 h-4 text-[#e11d35]" />
              تحليل مبدئي مجاني
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-[#070708]">
              محتاج تعرف موقعك الحالي محتاج إيه؟
            </h3>
            <p className="text-sm text-zinc-700 leading-relaxed max-w-2xl">
              أرسل رابط موقعك عبر واتساب واحصل على تحليل مبدئي مجاني لخدمتي تصميم المواقع
              وتحسين محركات البحث، ثم نحدد معك أنسب عرض لاحتياجك.
            </p>
          </div>
          <a
            href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
              "مرحباً كيان ميديا، أرغب في طلب تحليل موقعي مجاناً."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white text-sm font-bold transition-colors min-h-[44px] shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>اطلب تحليل موقعك مجاناً</span>
          </a>
        </div>
      </div>
    </section>
  );
}
