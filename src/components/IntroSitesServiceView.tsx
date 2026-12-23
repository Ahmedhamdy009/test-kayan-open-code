import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Gauge,
  Globe,
  LayoutDashboard,
  Palette,
  Search,
  Smartphone,
  MessageCircle,
} from "lucide-react";
import { KAYAN_BRAND, METHODOLOGY_STEPS } from "@/data/kayan-data";
import { getImgDims, getSrcSet } from "@/data/image-dims";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import ServicesFaqAccordion, { FaqEntry } from "@/components/ServicesFaqAccordion";

const INTRO_FEATURES = [
  {
    icon: Palette,
    title: "تصميم جذاب ومخصص",
    desc: "تصميم يعكس هوية نشاطك ورسالتك بدلاً من قالب جاهز متكرر، مع ترتيب بصري واضح يبرز خدماتك ومزاياك التنافسية.",
  },
  {
    icon: Smartphone,
    title: "تصميم متجاوب بالكامل",
    desc: "تجربة متسقة وسهلة على الهاتف والتابلت والكمبيوتر، لأن نسبة كبيرة من زوارك تصل من البحث عبر الجوال.",
  },
  {
    icon: Gauge,
    title: "سرعة تحميل عالية",
    desc: "صور مضغوطة وكود خفيف وبنية تقنية نظيفة تجعل الصفحات تفتح بسرعة وتحافظ على تركيز الزائر.",
  },
  {
    icon: LayoutDashboard,
    title: "لوحة تحكم مريحة",
    desc: "تحديث النصوص والصور والخدمات بنفسك من لوحة تحكم واضحة دون الحاجة للتواصل مع المبرمج في كل تعديل بسيط.",
  },
  {
    icon: Search,
    title: "تهيئة لمحركات البحث (SEO)",
    desc: "بناء الصفحات بعناوين ووصف وروابط داخلية سليمة، وتجهيز الموقع تقنياً ليظهر في نتائج البحث ويجلب عملاء جدد.",
  },
  {
    icon: MessageCircle,
    title: "قنوات تواصل واضحة",
    desc: "أزرار اتصال وواتساب ونموذج تواصل وروابط السوشيال ميديا والخرائط في أماكن بارزة تسهّل على العميل خطوة البدء.",
  },
];

const INTRO_AUDIENCE = [
  "الشركات والمؤسسات التي تريد حضوراً رقمياً رسمياً",
  "العيادات والمراكز الطبية والخدمات الصحية",
  "مكاتب المحاماة والاستشارات والخدمات المهنية",
  "شركات المقاولات والتطوير العقاري",
  "المطاعم والفنادق والخدمات السياحية",
  "مقدمو الخدمات المنزلية والفنية والصيانة",
];

const INTRO_SCOPE = [
  "صفحة رئيسية قوية تعرّف بنشاطك وتقود الزائر للتواصل",
  "صفحة من نحن تعرض خبرتك وفريقك ورؤيتك",
  "صفحات مستقلة لكل خدمة أو تخصص",
  "معرض أعمال أو صور يثبت جودة ما تقدمه",
  "صفحة تواصل ونموذج طلبات + أزرار اتصال وواتساب",
  "مدونة أو قسم أخبار اختيارياً لإثراء المحتوى والسيو",
  "ربط الدومين والاستضافة وشهادة SSL",
  "رفع الموقع على خرائط جوجل وربطه بأدوات القياس",
];

const INTRO_PROJECTS = [
  {
    title: "شركة سنود الفندقية",
    domain: "snoodhotels.sa",
    image: "/images/projects/snoodhotels.webp",
    detailPath: "/سابقة أعمالنا/شـركة-سـنود-الفندقية/",
  },
  {
    title: "مؤسسة تفاصيل المعمار الحديث",
    domain: "tfasilalmeamar.com",
    image: "/images/projects/tfasil.webp",
    detailPath: "/سابقة أعمالنا/مؤسسة-تفاصيل-المعمار-الحديث/",
  },
  {
    title: "آي بي إس للخدمات البترولية",
    domain: "ips-eg.org",
    image: "/images/projects/ips-eg.webp",
    detailPath: "/سابقة أعمالنا/i-p-s-petroleum-services/",
  },
];

export const INTRO_FAQS: FaqEntry[] = [
  {
    q: "ما هي تكلفة تصميم موقع تعريفي في كيان ميديا؟",
    a: "تختلف التكلفة حسب عدد الصفحات والمزايا المطلوبة مثل المدونة أو معرض الأعمال أو الربط بأنظمة خارجية. نحدد نطاق العمل أولاً ثم نرسل عرض سعر واضحاً ومفصلاً يناسب حجم نشاطك دون تكاليف مفاجئة.",
  },
  {
    q: "كم يستغرق تنفيذ الموقع التعريفي؟",
    a: "يستغرق تصميم موقع تعريفي عادةً من 10 إلى 15 يوم عمل حسب سرعة توفر المحتوى والملاحظات، بينما تحتاج المشاريع الأكبر إلى مدة أطول نحددها في خطة التنفيذ قبل البدء.",
  },
  {
    q: "هل الموقع التعريفي متوافق مع الجوال ومهيأ لمحركات البحث؟",
    a: "نعم، جميع المواقع تُبنى بتصميم متجاوب يعمل على جميع الشاشات، مع تهيئة أساسية لمحركات البحث تشمل العناوين والوصف وسرعة التحميل والروابط الداخلية وملفات الخرائط وSchema.",
  },
  {
    q: "هل أستطيع تعديل محتوى الموقع بنفسي بعد التسليم؟",
    a: "نعم، نسلّم الموقع بلوحة تحكم مرنة تتيح لك تحديث النصوص والصور والخدمات والأخبار بسهولة، ونوفر تدريباً مختصراً على الاستخدام مع دعم فني بعد التسليم.",
  },
  {
    q: "ما الفرق بين الموقع التعريفي والمتجر الإلكتروني؟",
    a: "الموقع التعريفي يعرض نشاطك وخدماتك وأعمالك ويقود الزائر للتواصل أو طلب الخدمة، أما المتجر الإلكتروني فيضيف كتالوج منتجات وسلة شراء وبوابات دفع وشحن وإدارة مخزون وطلبات. إذا كنت تبيع منتجات أونلاين فقد تحتاج متجراً إلكترونياً.",
  },
];

export default function IntroSitesServiceView() {
  const heroImage = "/images/wp/web-directory-search-engine-browser--4eea8ab2.webp";
  const heroDims = getImgDims(heroImage);

  return (
    <>
      {/* 1. Intro + Visual */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              مواقع تعريفية للشركات والخدمات
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-[1.28]">
              موقع تعريفي احترافي يعرّف بنشاطك ويحوّل الزائر إلى عميل
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              في كيان ميديا، ندرك أن الموقع التعريفي هو البوابة الأولى لتعريف العالم بهوية عملك
              ورسالتك. نقدم لك خدمة تصميم المواقع التعريفية بطريقة احترافية تعكس رؤيتك وقيمك،
              وتُظهر شركتك بأفضل صورة.
            </p>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              الموقع التعريفي هو أداة أساسية لتعزيز تواجدك الرقمي وتقديم شركتك أو خدماتك للجمهور
              بطريقة جذابة وفعالة. في كيان ميديا نبني الموقع حول هدف واحد: أن يجد العميل ما يبحث
              عنه بسهولة، ويفهم ما تقدمه، ثم يتواصل معك دون تعقيد.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/طلب-عرض-سعر/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white text-sm font-extrabold transition-colors min-h-[48px]"
              >
                اطلب عرض سعر لموقعك
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                  "مرحباً كيان ميديا، أرغب في الاستفسار عن خدمة تصميم موقع تعريفي."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white text-sm font-bold transition-colors min-h-[48px]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                تواصل عبر واتساب
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="rounded-3xl overflow-hidden border border-black/10 bg-[#f6f6f8] shadow-sm">
              <img
                src={heroImage}
                srcSet={getSrcSet(heroImage)}
                sizes="(max-width: 1024px) 100vw, 520px"
                width={heroDims.width}
                height={heroDims.height}
                alt="تصميم موقع تعريفي احترافي لشركة — كيان ميديا"
                loading="eager"
                decoding="async"
                className="w-full h-auto object-contain"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* 2. What we deliver */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              ما الذي نقدمه في خدمة تصميم المواقع التعريفية؟
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              حل متكامل لتصميم موقع تعريفي وفق أعلى المعايير
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.9]">
              من التخطيط وهيكلة الصفحات حتى التصميم والبرمجة والاختبار والإطلاق، نتابع معك كل خطوة
              لنقدم موقعاً يعبّر عن نشاطك ويسهل إدارته بعد التسليم.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INTRO_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <article
                  key={feat.title}
                  className="p-6 rounded-2xl bg-white border border-black/10 space-y-3"
                >
                  <span className="w-11 h-11 rounded-xl bg-[#070708] text-white flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-[#070708]">{feat.title}</h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">{feat.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Scope + audience */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="rounded-3xl bg-[#070708] text-white p-7 sm:p-9 space-y-5">
            <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#e11d35]" />
              مكوّنات الموقع التعريفي
            </p>
            <h2 className="text-2xl sm:text-3xl font-black leading-snug">
              ماذا يشمل الموقع التعريفي عادةً؟
            </h2>
            <ul className="space-y-3">
              {INTRO_SCOPE.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-[#e11d35] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-[#f6f6f8] border border-black/10 p-7 sm:p-9 space-y-5">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              لمن يناسب الموقع التعريفي؟
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#070708] leading-snug">
              مناسب لكل نشاط يقدّم خدمة أو خبرة يحتاج العميل أن يتعرف عليها قبل التواصل
            </h2>
            <ul className="grid grid-cols-1 gap-3">
              {INTRO_AUDIENCE.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-zinc-800 bg-white border border-black/10 rounded-xl p-3.5 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#b51226] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Projects */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#b51226]" />
                نماذج من أعمالنا
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#070708]">
                مواقع تعريفية ومؤسسية نفذناها لعملائنا
              </h2>
            </div>
            <Link
              href="/سابقة-الاعمال/"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#070708] hover:text-[#e11d35] transition-colors"
            >
              تصفح سابقة الأعمال
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {INTRO_PROJECTS.map((proj) => {
              const dims = getImgDims(proj.image);
              return (
                <Link
                  key={proj.detailPath}
                  href={proj.detailPath}
                  className="group rounded-2xl bg-white border border-black/10 hover:border-[#e11d35] overflow-hidden transition-colors flex flex-col"
                >
                  <div className="aspect-[16/10] bg-[#0b0b0f] overflow-hidden border-b border-black/10">
                    <img
                      src={proj.image}
                      srcSet={getSrcSet(proj.image)}
                      sizes="(max-width: 768px) 100vw, 400px"
                      width={dims.width}
                      height={dims.height}
                      alt={`نموذج موقع تعريفي — ${proj.title}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain bg-[#0b0b0f] group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 space-y-1">
                    <p className="font-extrabold text-[#070708] text-sm sm:text-base">{proj.title}</p>
                    <p dir="ltr" className="text-xs font-mono text-zinc-500 text-right">
                      {proj.domain}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Process */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              خطوات التنفيذ
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#070708]">
              من الفكرة إلى إطلاق الموقع في 5 مراحل واضحة
            </h2>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {METHODOLOGY_STEPS.map((step) => (
              <li
                key={step.step}
                className="p-5 rounded-2xl bg-[#f6f6f8] border border-black/10 space-y-2"
              >
                <span className="font-mono text-xl font-black text-[#e11d35]">{step.step}</span>
                <h3 className="font-extrabold text-[#070708]">{step.title}</h3>
                <p className="text-sm text-zinc-700 leading-relaxed">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#b51226]" />
                أسئلة شائعة
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#070708]">
                أسئلة شائعة حول تصميم المواقع التعريفية
              </h2>
            </div>
            <Link
              href="/الأسئلة-الشائعة/"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#070708] hover:text-[#b51226] transition-colors shrink-0"
            >
              <span>كل الأسئلة الشائعة</span>
              <ArrowLeft className="w-4 h-4 text-[#e11d35]" />
            </Link>
          </div>
          <ServicesFaqAccordion items={INTRO_FAQS} idPrefix="intro-faq" />
        </div>
      </section>

      {/* 7. Related links */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="text-xl sm:text-2xl font-black text-[#070708]">خدمات وروابط مرتبطة</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "تصميم وتطوير المواقع",
                href: "/تصميم-مواقع-أنترنت/",
                note: "الخدمة العامة: مواقع الشركات والمتاجر والمدونات",
              },
              {
                title: "شركة تصميم مواقع في مصر",
                href: "/web-design-company-in-egypt/",
                note: "دليل خاص بالسوق المصري: الأنواع والمراحل والاختيار",
              },
              {
                title: "المتاجر الإلكترونية",
                href: "/المتاجر-الالكترونيه/",
                note: "بيع أونلاين وربط الدفع والشحن",
              },
              {
                title: "سابقة الأعمال",
                href: "/سابقة-الاعمال/",
                note: "نماذج حقيقية بصور وروابط مباشرة",
              },
            ].map((rl) => (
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
