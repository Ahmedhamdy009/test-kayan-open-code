import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Cpu,
  CreditCard,
  DatabaseBackup,
  Globe,
  Headphones,
  Lock,
  Phone,
  RefreshCw,
  Server,
  ShieldCheck,
} from "lucide-react";
import { KAYAN_BRAND, PAYMENT_INTEGRATIONS, TECH_PARTNERS } from "@/data/kayan-data";
import { getImgDims, getSrcSet } from "@/data/image-dims";
import { PaymentLogoMark } from "@/components/PaymentLogos";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import ServicesFaqAccordion, { FaqEntry } from "@/components/ServicesFaqAccordion";
import ServiceProjectsShowcase from "@/components/ServiceProjectsShowcase";

// Verified hosting & support deliverables (from src/data/kayan-data.ts and homepage InfrastructureSectionV4)
const HOSTING_DELIVERABLES = [
  {
    icon: Server,
    title: "سيرفرات سريعة ومستقرة",
    desc: "استضافة سحابية بموارد سريعة تضمن استقرار موقعك ومتجرك أمام الزيارات العالية، بزمن تشغيل مرتفع.",
  },
  {
    icon: ShieldCheck,
    title: "حماية متقدمة وتشفير SSL",
    desc: "شهادات أمان SSL وجدار حماية نشط وتشفير كامل لبيانات عملائك ومعاملاتهم الإلكترونية.",
  },
  {
    icon: DatabaseBackup,
    title: "نسخ احتياطي دوري تلقائي",
    desc: "حفظ دوري لقاعدة البيانات والملفات مع إمكانية الاستعادة السريعة عند أي طارئ.",
  },
  {
    icon: Headphones,
    title: "دعم فني متخصص ومتواصل",
    desc: "فريق دعم فني جاهز لحل أي طارئ عبر الهاتف وواتساب والبريد الإلكتروني، مع تحديثات أمنية مستمرة.",
  },
];

const TECH_ROLES: Record<string, string> = {
  WordPress: "أنظمة إدارة المحتوى",
  cPanel: "لوحة التحكم بالسيرفر",
  Hostinger: "استضافة سحابية سريعة",
  Bluehost: "بنية استضافة موثوقة",
  GoDaddy: "إدارة النطاقات العالمية",
};

// Backup & security band per plan
const SECURITY_ITEMS = [
  "نسخ احتياطي دوري لقاعدة البيانات والملفات",
  "إمكانية استعادة الموقع بسرعة عند أي طارئ",
  "تشفير كامل للمعاملات وشهادات SSL",
  "تحديثات أمنية مستمرة للأنظمة والإضافات",
  "مراقبة استقرار الموقع وتوافقه مع مختلف الأجهزة",
  "إعداد النطاق الرسمي والبريد المؤسسي",
];

// Ongoing support band
const SUPPORT_ITEMS = [
  {
    icon: RefreshCw,
    title: "تحديثات مستمرة",
    desc: "تحديث المحتوى والأنظمة والإضافات والحفاظ على الأداء الأمثل بعد الإطلاق.",
  },
  {
    icon: Cpu,
    title: "تحسين الأداء",
    desc: "متابعة سرعة الموقع واستقرار السيرفر ومعالجة أي بطء أو أخطاء برمجية.",
  },
  {
    icon: Globe,
    title: "إدارة النطاق والبريد",
    desc: "حجز وإدارة النطاق وربطه ببريد رسمي باسم شركتك وضبط السجلات بالكامل.",
  },
];

export const HOSTING_FAQS: FaqEntry[] = [
  {
    q: "هل توفرون استضافة ونقل موقعي الحالي؟",
    a: "نعم، نوفر استضافة سريعة ومستقرة وننفذ الإعداد والربط والاختبار الكامل قبل التسليم مع دعم فني متواصل وحل أي مشكلة قد تظهر أثناء النقل.",
  },
  {
    q: "هل الاستضافة تشمل SSL ونسخاً احتياطياً؟",
    a: "نعم، تشمل الخدمة شهادات أمان SSL وتشفير كامل للمعاملات، ونسخاً احتياطياً دورياً لقاعدة البيانات والملفات مع إمكانية الاستعادة السريعة.",
  },
  {
    q: "هل تدعمون ووردبريس ولوحات التحكم؟",
    a: "نعم، نتعامل مع منصات الاستضافة وإدارة المواقع المعتمدة مثل WordPress وcPanel وHostinger وBluehost وGoDaddy في إعداد الموقع ونقله ودعمه.",
  },
  {
    q: "هل يوجد دعم فني وصيانة بعد التسليم؟",
    a: "بالتأكيد، نقدم خطط دعم وصيانة دورية وتحديثات أمنية ونسخاً احتياطياً مستمراً، مع فريق متابعة عبر الهاتف وواتساب والبريد الإلكتروني لعملائنا في مصر والسعودية.",
  },
];

const RELATED_SERVICES = [
  { title: "تصميم وتطوير المواقع", href: "/تصميم-مواقع-أنترنت/", note: "موقع سريع مبني للمستقبل" },
  { title: "المتاجر الإلكترونية", href: "/المتاجر-الالكترونيه/", note: "متجر مربوط بالدفع والشحن" },
  { title: "تحسين محركات البحث (SEO)", href: "/تحسين-محركات-البحث-seo/", note: "سرعة وتقنية تدعم الظهور" },
  { title: "طلب عرض سعر", href: "/طلب-عرض-سعر/", note: "حدّد احتياجك من الاستضافة" },
];

export default function HostingServiceView() {
  return (
    <>
      {/* 1. Intro Narrative + Stability Card */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              الاستضافة والدعم الفني
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-[1.28]">
              استضافة سحابية مستقرة وحماية ودعم فني متواصل بعد الإطلاق
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              نحافظ على عمل موقعك أو متجرك بأعلى كفاءة وأمان على مدار الساعة، مع نسخ احتياطي دوري
              وتحديثات أمنية مستمرة وفريق دعم فني جاهز لحل أي طارئ فوراً، وبنية استضافة سريعة
              وموثوقة تدعم الزيارات العالية.
            </p>
            <p className="text-sm sm:text-base text-[#070708] font-semibold leading-[1.9]">
              نبدأ من حجز النطاق والبريد المؤسسي، مروراً بإعداد السيرفر وربط الموقع، وحتى المتابعة
              والصيانة الدورية بعد الإطلاق.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                  "مرحباً كيان ميديا، أرغب في الاستفسار عن الاستضافة والدعم الفني لموقعي."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white text-sm font-bold transition-colors min-h-[44px]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>اسأل مهندساً عبر واتساب</span>
              </a>
              <a
                href={`tel:${KAYAN_BRAND.phone}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#070708] hover:bg-[#e11d35] text-white text-sm font-bold transition-colors min-h-[44px]"
              >
                <Phone className="w-4 h-4" />
                <span>اتصل الآن</span>
              </a>
            </div>
          </div>

          {/* Stability Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#070708] text-white p-6 sm:p-8 border border-white/10 shadow-xl space-y-5">
              <div className="space-y-1 border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff8a98]">
                  <Server className="w-3.5 h-3.5 text-[#e11d35]" />
                  بنية تحتية مطمئنة
                </span>
                <h3 className="text-xl font-black text-white">استضافة تعمل دون توقف</h3>
              </div>
              <ul className="space-y-3">
                {[
                  "سيرفرات سريعة بموارد مستقرة",
                  "شهادات SSL وحماية من الهجمات",
                  "نسخ احتياطي تلقائي واستعادة سريعة",
                  "نطاق رسمي وبريد مؤسسي باسم شركتك",
                  "دعم فني متخصص ومتابعة مستمرة",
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
                <Lock className="w-4 h-4 text-[#e11d35] shrink-0 mt-0.5" />
                <span>تشفير كامل للمعاملات ومراقبة مستمرة لاستقرار الموقع.</span>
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
              ماذا ستحصل عليه في خدمة الاستضافة والدعم الفني؟
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
              بنية استضافة سريعة وموثوقة مع حماية متقدمة ونسخ احتياطي ودعم فني متواصل.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HOSTING_DELIVERABLES.map((feat) => {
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

      {/* 3. Tech Partners (Dark Band) */}
      <section className="py-14 sm:py-20 bg-[#070708] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#e11d35]" />
              الشراكات التقنية
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              منصات الاستضافة وإدارة المواقع المعتمدة
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-[1.85]">
              نعمل مع منصات موثوقة في الاستضافة وإدارة المحتوى والنطاقات لإعداد موقعك ونقله ودعمه
              بالكامل.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {TECH_PARTNERS.map((tp) => {
              const dims = getImgDims(tp.img);
              return (
                <article
                  key={tp.name}
                  className="rounded-2xl bg-gradient-to-br from-[#191922] to-[#111116] border border-white/12 hover:border-[#e11d35]/60 transition-all p-5 flex flex-col items-center justify-center gap-3 text-center"
                >
                  <div className="h-12 w-full flex items-center justify-center">
                    <img
                      src={tp.img}
                      srcSet={getSrcSet(tp.img)}
                      sizes="180px"
                      width={dims.width}
                      height={dims.height}
                      alt={tp.name}
                      loading="lazy"
                      className="max-h-10 max-w-[150px] object-contain"
                    />
                  </div>
                  <div className="pt-2 border-t border-white/10 w-full">
                    <p className="text-xs font-bold text-zinc-200">{tp.name}</p>
                    <p className="text-[11px] text-zinc-400 mt-1">
                      {TECH_ROLES[tp.name] || "شريك تقني"}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Backup & Security (Porcelain Band) */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              النسخ الاحتياطي والأمان
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              حماية واستقرار لموقعك على مدار الساعة
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
              جدار حماية نشط وتشفير كامل لبيانات عملائك ومعاملاتهم الإلكترونية، مع نسخ احتياطي دوري
              وإمكانية استعادة سريعة عند أي طارئ.
            </p>
            <div className="p-5 rounded-2xl bg-white border border-black/10 space-y-2">
              <p className="text-sm font-extrabold text-[#070708] flex items-center gap-2">
                <DatabaseBackup className="w-4 h-4 text-[#b51226]" />
                النسخ الاحتياطي الدوري
              </p>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                حفظ تلقائي دوري لقاعدة البيانات والملفات، مع استعادة سريعة تحمي استمرارية عملك.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SECURITY_ITEMS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-black/10"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#b51226] shrink-0 mt-0.5" />
                  <span className="text-sm font-bold text-[#070708] leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Payment Gateways Integration + Ongoing Support (Dark Band) */}
      <section className="py-14 sm:py-20 bg-[#0b0b0f] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          {/* Payment gateways as integration */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#e11d35]" />
                بوابات الدفع كربط
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                ربط بوابات الدفع لمتجرك
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-[1.9]">
                نربط متجرك بأشهر بوابات الدفع المحلية والدولية مع اختبار عملي قبل الإطلاق لضمان
                نجاح عمليات الدفع، ضمن بنية استضافة آمنة ومشفرة.
              </p>
              <div className="flex items-start gap-2.5 p-4 rounded-2xl bg-white/[0.05] border border-white/10 text-xs sm:text-sm text-zinc-200 leading-relaxed">
                <CreditCard className="w-4 h-4 text-[#e11d35] shrink-0 mt-0.5" />
                <span>تُحدد البوابات المناسبة حسب السوق المستهدف ونشاط المتجر.</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-[#111116] border border-white/10 p-5 sm:p-7">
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
                  تشفير كامل للمعاملات وشهادات حماية SSL واختبار عملي قبل الإطلاق.
                </p>
              </div>
            </div>
          </div>

          {/* Ongoing support */}
          <div className="space-y-8">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#e11d35]" />
                الدعم المستمر
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                صيانة ومتابعة بعد الإطلاق
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {SUPPORT_ITEMS.map((sup) => {
                const Icon = sup.icon;
                return (
                  <article
                    key={sup.title}
                    className="p-6 rounded-2xl bg-[#111116] border border-white/10 hover:border-[#e11d35]/60 transition-all space-y-3"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[#e11d35]/15 text-[#ff8a98] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-white">{sup.title}</h3>
                    <p className="text-sm text-zinc-300 leading-[1.85]">{sup.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ServiceProjectsShowcase
        service="hosting-support"
        title="مواقع ومنصات حقيقية من أعمالنا"
        description="نماذج من مشاريع كيان ميديا المتنوعة التي تعتمد على بنية سريعة واستقرار وحماية مستمرة."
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
                أسئلة شائعة حول الاستضافة والدعم الفني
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
          <ServicesFaqAccordion items={HOSTING_FAQS} />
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
