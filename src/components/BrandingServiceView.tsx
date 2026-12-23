import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  FileText,
  Layers,
  Palette,
  PenTool,
  Printer,
  Sparkles,
  Type,
} from "lucide-react";
import { KAYAN_BRAND } from "@/data/kayan-data";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import ServicesFaqAccordion, { FaqEntry } from "@/components/ServicesFaqAccordion";
import ServiceProjectsShowcase from "@/components/ServiceProjectsShowcase";

// Identity components per the approved internal pages plan + verified kayan-data.ts
const BRAND_COMPONENTS = [
  {
    icon: PenTool,
    title: "الشعار",
    desc: "تصميم شعار فريد ومعبّر عن مجال عملك، يرسّخ اسم شركتك في ذهن العميل من اللحظة الأولى.",
  },
  {
    icon: Palette,
    title: "الألوان",
    desc: "نظام ألوان متسق يعكس شخصية العلامة التجارية ويُستخدم بثبات على جميع التطبيقات.",
  },
  {
    icon: Type,
    title: "الخطوط",
    desc: "اختيار خطوط عربية وإنجليزية مناسبة تضمن وضوح القراءة وتوحيد المظهر على كل المواد.",
  },
  {
    icon: BookOpen,
    title: "دليل استخدام الهوية",
    desc: "دليل كامل للهوية البصرية يوضح طريقة استخدام الشعار والألوان والخطوط في مختلف التطبيقات.",
  },
  {
    icon: FileText,
    title: "ملف الشركة",
    desc: "تصميم ملف الشركة والعروض التقديمية لتقديم نشاطك واحترافيتك للعملاء والشركاء.",
  },
];

// Verified deliverables from src/data/kayan-data.ts
const BRAND_DELIVERABLES = [
  {
    icon: Sparkles,
    title: "هوية بصرية متكاملة",
    desc: "هوية بصرية احترافية ومتسقة من الشعار والألوان والخطوط حتى دليل الاستخدام الكامل ومطبوعات الشركة وملف التعريف.",
  },
  {
    icon: Layers,
    title: "وحدة المظهر في كل مكان",
    desc: "توحيد المظهر عبر الموقع الإلكتروني وحسابات السوشيال ميديا والمطبوعات ليبدو نشاطك التجاري أكثر احترافية.",
  },
  {
    icon: FileText,
    title: "ملف الشركة والعروض",
    desc: "تصميم ملف الشركة والعروض التقديمية بأسلوب يعكس هوية علامتك التجارية ويترك انطباعاً مؤسسياً قوياً.",
  },
  {
    icon: BookOpen,
    title: "دليل هوية قابل للتطبيق",
    desc: "تسليم هويتك في ملفات جاهزة للاستخدام على الويب والسوشيال ميديا والمطبوعات بجميع الصيغ المناسبة.",
  },
];

// Verbatim print materials from the archived kayanmedia.com/تصميم-الهويات-التجارية/ page
const PRINT_MATERIALS = [
  "تصميم شعار موقع وكارت شخصي",
  "تصميم عقود وأوراق رسمية ومالية",
  "تصميم أختام وأظرف",
  "تصميم فواتير وسندات قبض ودفع",
  "تصميم منشورات وكتالوج وبروشور",
  "تصميم مطبوعات ومؤتمرات",
  "تصميم بنرات ولوحات واستيكر",
  "تصميم بوسترات بكافة الأحجام والأشكال",
  "كتالوجات وبروشورات ومطبوعات الشركات",
];

export const BRAND_FAQS: FaqEntry[] = [
  {
    q: "ما هي الهوية التجارية ولماذا أحتاجها؟",
    a: "الهوية التجارية هي أساس نجاح أي شركة، فهي تخبر المستهلك بما تقدمه من جودة وما يميزك عن المنافسين. نحن متخصصون في بناء العلامات التجارية وتوصيل شعارك وتصاميم الهوية المؤسسية وفق المعايير المهنية.",
  },
  {
    q: "ما الذي تتضمنه حزمة تصميم الهوية؟",
    a: "تشمل الحزمة الشعار والألوان والخطوط ودليل استخدام الهوية وملف الشركة والعروض التقديمية، بالإضافة إلى مطبوعات الشركات والهوية المكتبية مثل الكروت والبروشور والبنرات والأختام.",
  },
  {
    q: "كيف يتم تحديد تكلفة تصميم الهوية؟",
    a: "يتم دراسة المواصفات المطلوبة وحساب التكلفة بناءً على طلب العميل، ثم نرسل عرض سعر وكتابة عقد رسمي يوضح نطاق العمل والمخرجات.",
  },
  {
    q: "هل التصميمات جاهزة للطباعة؟",
    a: "نعم، جميع التصميمات متوافقة تماماً مع آلات الطباعة بجميع الصيغ والأحجام، ويتم تنفيذها بأحدث التقنيات من خلال فريق عمل محترف في مجال التصميم.",
  },
];

const RELATED_SERVICES = [
  { title: "تصميم وتطوير المواقع", href: "/تصميم-مواقع-أنترنت/", note: "موقع يعكس هويتك الجديدة" },
  { title: "التسويق الإلكتروني", href: "/التسويق-الالكتروني-2/", note: "حملات تسويقية بهويتك الموحدة" },
  { title: "طلب عرض سعر", href: "/طلب-عرض-سعر/", note: "جهّز متطلبات هويتك" },
  { title: "سابقة الأعمال", href: "/سابقة-الاعمال/", note: "استعرض مشاريعنا الحقيقية" },
];

export default function BrandingServiceView() {
  return (
    <>
      {/* 1. Intro Narrative + What Is Branding Card */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              تصميم الهويات التجارية
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-[1.28]">
              أوصل لعملائك من خلال هوية تجارية احترافية تعكس جودة علامتك التجارية
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              الهوية التجارية هي أساس نجاح أي شركة سواء كانت كبيرة أو صغيرة، ووضع خطة استراتيجية
              للتعريف بالعلامة التجارية هو الحل الأمثل في ظل الأسواق المليئة بالمنافسين. هوية الشركة
              هي الوعد الذي تخبر به المستهلك: ما تقدمه من جودة، وما يفرّق بينك وبين المنافسين.
            </p>
            <p className="text-sm sm:text-base text-[#070708] font-semibold leading-[1.9]">
              نصمم هوية بصرية احترافية متسقة من الشعار والألوان والخطوط حتى دليل الاستخدام الكامل
              ومطبوعات الشركة وملف التعريف، لتبدو علامتك التجارية جديرة بالثقة منذ اللحظة الأولى.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                  "مرحباً كيان ميديا، أرغب في طلب تصميم هوية تجارية لشركتي."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white text-sm font-bold transition-colors min-h-[44px]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>اطلب هويتك الآن</span>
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

          {/* Brand Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#070708] text-white p-6 sm:p-8 border border-white/10 shadow-xl space-y-5">
              <div className="space-y-1 border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff8a98]">
                  <Palette className="w-3.5 h-3.5 text-[#e11d35]" />
                  هوية بمواصفات خاصة
                </span>
                <h3 className="text-xl font-black text-white">هوية لشركتك بمواصفات خاصة</h3>
              </div>
              <p className="text-sm sm:text-[15px] text-zinc-200 leading-[1.95]">
                نحن متخصصون في بناء العلامات التجارية للمساعدة في توصيل شعار التصاميم الإبداعية
                وتصاميم الهوية المؤسسية وفق المعايير المهنية من خلال فريق احترافي.
              </p>
              <ul className="space-y-3">
                {[
                  "شعار فريد ومعبّر عن مجال عملك",
                  "نظام ألوان وخطوط متسق",
                  "دليل استخدام الهوية الكامل",
                  "ملف شركة وعروض تقديمية",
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
                يتم دراسة المواصفات المطلوبة وحساب التكلفة بناءً على طلب العميل، ثم نرسل عرض سعر
                وكتابة عقد رسمي.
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
              ماذا ستحصل عليه في خدمة تصميم الهوية التجارية؟
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
              حزمة هوية كاملة تمنح نشاطك التجاري حضوراً مؤسسياً متسقاً على الويب والمطبوعات
              والسوشيال ميديا.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BRAND_DELIVERABLES.map((feat) => {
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

      {/* 3. Brand Components (Dark Band) */}
      <section className="py-14 sm:py-20 bg-[#070708] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#e11d35]" />
              مكونات الهوية
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
              مكونات الهوية التجارية المتكاملة
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-[1.85]">
              هوية الشركة مشتقة مما أنت عليه والهدف الذي تريد أن تصل بشركتك إليه، لذلك نبني كل عنصر
              بصري ليعبّر عن ذلك بوضوح.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {BRAND_COMPONENTS.map((comp) => {
              const Icon = comp.icon;
              return (
                <article
                  key={comp.title}
                  className="p-6 rounded-2xl bg-[#111116] border border-white/10 hover:border-[#e11d35]/60 transition-all space-y-3"
                >
                  <span className="w-10 h-10 rounded-xl bg-[#e11d35]/15 text-[#ff8a98] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-base sm:text-lg font-extrabold text-white">{comp.title}</h3>
                  <p className="text-sm text-zinc-300 leading-[1.85]">{comp.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Corporate Identity & Print Materials (Porcelain Band) */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              الهوية المكتبية والمطبوعات
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              تصميم الهوية المكتبية ومطبوعات الشركات
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
              نصمم مطبوعات الشركات والهوية المكتبية (بروشور – كروت – بنرات – استيكر – دفاتر عقود –
              أختام – إلخ) وننفذها بأحدث التقنيات من خلال فريق عمل محترف في مجال التصميم.
            </p>
            <div className="p-5 rounded-2xl bg-white border border-black/10 space-y-2">
              <p className="text-sm font-extrabold text-[#070708] flex items-center gap-2">
                <Printer className="w-4 h-4 text-[#b51226]" />
                جاهزة للطباعة
              </p>
              <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed">
                جميع التصميمات متوافقة تماماً مع آلات الطباعة بجميع الصيغ والأحجام، بوقت قياسي ودقة
                متناهية.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PRINT_MATERIALS.map((item) => (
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

      <ServiceProjectsShowcase
        service="branding"
        title="هويات بصرية حقيقية نفذناها"
        description="نماذج من مشاريع كيان ميديا التي بدأت بهوية بصرية متسقة: من متاجر المنتجات إلى الضيافة والمجموعات متعددة الأنشطة."
      />

      {/* 5. FAQs (All in SSR HTML) */}
      <section className="py-14 sm:py-16 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-2">
                <span className="w-8 h-[2px] bg-[#b51226]" />
                إجابات واضحة
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#070708]">
                أسئلة شائعة حول تصميم الهوية التجارية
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
          <ServicesFaqAccordion items={BRAND_FAQS} />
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
