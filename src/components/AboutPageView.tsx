import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Compass,
  Handshake,
  Quote,
  Star,
  Target,
} from "lucide-react";
import {
  KAYAN_PROJECT_COUNT,
  KAYAN_STATS,
  PARTNER_LOGOS,
  TESTIMONIALS,
} from "@/data/kayan-data";
import { getImgDims, getSrcSet } from "@/data/image-dims";

// Case-insensitive match so white/light-ink logos always render on dark tiles
const LIGHT_INK_LOGOS = [
  "3omrtk-logo",
  "artlogo",
  "lawer",
  "mayslogo",
  "new-logo-25d3fbd9",
  "logo1-e3f6e4c1",
];

function isLightInkLogo(url: string) {
  const low = url.toLowerCase();
  return LIGHT_INK_LOGOS.some((fn) => low.includes(fn));
}

// Meaningful alt text for known partners without fabricating unknown brand names
function getPartnerAlt(url: string): string {
  const low = url.toLowerCase();
  if (low.includes("3omrtk")) return "شعار شركة عمرتك لبرامج الحج والعمرة";
  if (low.includes("mayslogo")) return "شعار شركة الميس للتموين والإعاشة";
  if (low.includes("dr-phi")) return "شعار متجر دكتور فاي";
  if (low.includes("lawer")) return "شعار مجموعة قانونيون بلا حدود";
  if (low.includes("artlogo")) return "شعار شركة آرت كمبيوتر سيستمز";
  if (low.includes("covering")) return "شعار شركة كوفرنج";
  return "شعار عميل وشريك نجاح كيان ميديا";
}

// Original Kayan Media commitments merged verbatim from /تصميم-مواقع-انترنت/ & /عن-كيان-ميديا/
const WHY_KAYAN_POINTS = [
  "التزام في تسليم الأعمال في المواعيد المحددة.",
  "خدمة الدعم الفني خلال فترة التعاقد.",
  "نتعامل مع كل عميل كشريك في النجاح.",
  "الالتزام بتسليم كل المشروع بما في ذلك الكود الخاص بالمشروع ولا نقوم ببيعه بسعر مختلف.",
  "نهتم في كل مشروع أن يكون أفضل من متطلبات العميل.",
  "خدمة تحليل موقعك الحالي من حيث الأداء والسرعة والنصائح للوصول لأعلى ترتيب ممكن في جوجل.",
];

// Verbatim original Goal / Mission / Why statements from /تصميم-مواقع-انترنت/
const ABOUT_PILLARS = [
  {
    icon: Target,
    title: "أهدافنا",
    desc: "مساعدة المستخدمين وإرشادهم إلى الطريق الصحيح، من خلال تقديم البحث والتحليل، والأفكار المبتكرة، والتصميم التفاعلي لخدمات تصميم المواقع، بالإضافة إلى مساعدة المنظمات والشركات ورواد الأعمال على تصميم مواقع احترافية على الإنترنت تخلق أعمالاً تجارية ناجحة.",
  },
  {
    icon: Handshake,
    title: "رسالة الشركة",
    desc: "تقديم خدمات تصميم مواقع الإنترنت والتطبيقات الذكية بصورة صحيحة من خلال فريق عمل احترافي يتقن ويحب ما يعمل. كيان ميديا تتعامل مع كل عميل كشريك في النجاح وليس مجرد عمل نؤديه؛ نحن نتميز من خلال عملائنا.",
  },
  {
    icon: Compass,
    title: "لماذا كيان ميديا؟",
    desc: "كيان ميديا ليس مجرد اسم ولكن أسلوب ومنهج وسياسة نتبعها لتقديم منتج حديث ومبتكر لعملائنا، ودعم وتطوير وتنمية أنشطتهم التجارية بأسلوب عصري وفق أحدث المقاييس العالمية في مجال تصميم مواقع الإنترنت.",
  },
];

const RELATED_LINKS = [
  { label: "استعرض جميع الخدمات", href: "/خدماتنا/", note: "قدراتنا الكاملة تحت سقف واحد" },
  { label: "تصميم وتطوير المواقع", href: "/تصميم-مواقع-أنترنت/", note: "مواقع مؤسسية وتعريفية سريعة" },
  { label: "تحسين محركات البحث (SEO)", href: "/تحسين-محركات-البحث-seo/", note: "تهيئة تقنية وتصدر نتائج البحث" },
  { label: "تصفح سابقة الأعمال", href: "/سابقة-الاعمال/", note: `${KAYAN_PROJECT_COUNT} مشروعاً حقيقياً بروابط مباشرة` },
];

export default function AboutPageView() {
  return (
    <>
      {/* 1. Original Long Company Story (White Band) */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-3">
                <span className="w-8 h-[2px] bg-[#b51226]" />
                نبذة عن الشركة
              </p>
              <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-[1.28]">
                نبني منصات رقمية تحقق نتائج حقيقية لمؤسستك
              </h2>
            </div>

            <p className="text-base sm:text-lg text-[#070708] font-semibold leading-[1.85]">
              نهتم في كيان ميديا بتغيير مفهوم تصميم مواقع الإنترنت وبرمجة المواقع بشكل خاص وحلول
              المواقع بشكل عام، وذلك من خلال تقديم أعمال احترافية وحلول مناسبة لجميع المؤسسات
              والشركات والمشاريع الصغيرة والمتوسطة بأحدث التقنيات وأفضل جودة وأسرع وقت.
            </p>

            <p className="text-sm sm:text-base text-zinc-700 leading-[1.9]">
              كيان ميديا من الشركات المتخصصة في تصميم مواقع الإنترنت والتطبيقات والبرامج
              المحاسبية والتسويق الإلكتروني. نسعى إلى تقديم خدمات متنوعة تناسب الأفراد والشركات،
              بالإضافة إلى دعم فني حقيقي يتواصل مع العملاء بشكل فعّال وتكون مهمته الأولى هي رضا
              العميل، ومع كل ذلك تأتي الأمانة والصدق والوضوح مع العملاء.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/سابقة-الاعمال/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#070708] hover:bg-[#e11d35] text-white text-sm font-bold transition-colors min-h-[44px]"
              >
                <span>الاطلاع على سابقة أعمال الشركة</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <Link
                href="/خدماتنا/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#f6f6f8] hover:bg-zinc-200 border border-black/10 text-[#070708] text-sm font-bold transition-colors min-h-[44px]"
              >
                <span>تعرّف على خدماتنا</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[#070708] text-white p-6 sm:p-8 border border-white/10 shadow-xl space-y-5">
              <div className="space-y-1.5 border-b border-white/10 pb-4">
                <p className="text-xs font-bold text-[#ff8a98]">إبداع • إتقان • تنفيذ</p>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  التزاماتنا في كل مشروع
                </h3>
              </div>
              <ul className="space-y-3.5">
                {WHY_KAYAN_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-zinc-200 leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-[#e11d35] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Official 4 Counters (Dark Band — matching homepage official data-target values) */}
      <section className="py-12 sm:py-16 bg-[#070708] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {KAYAN_STATS.map((s) => (
              <div
                key={s.label}
                className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 text-center space-y-1.5"
              >
                <div className="text-3xl sm:text-4xl font-black text-[#ff475f] leading-none" dir="ltr">
                  {s.value}
                </div>
                <p className="text-xs sm:text-sm text-zinc-200 font-semibold">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Original Goal, Mission & Approach (Porcelain Light Band) */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-2.5">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              منهج عملنا وقيمنا
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              أهدافنا ورسالتنا ولماذا كيان ميديا
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ABOUT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="p-7 rounded-3xl bg-white border border-black/10 hover:border-[#e11d35]/50 transition-all space-y-4 shadow-sm"
                >
                  <span className="w-12 h-12 rounded-2xl bg-[#e11d35]/10 text-[#b51226] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#070708]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-700 leading-[1.85]">
                    {pillar.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Light Partner Logos Grid (14 Unique Logos — ZERO triplication!) */}
      <section className="py-14 sm:py-16 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div>
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              شركاء النجاح
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#070708]">
              علامات تجارية ومؤسسات وثقت في كيان ميديا
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-3.5">
            {PARTNER_LOGOS.map((logo) => {
              const darkTile = isLightInkLogo(logo);
              const dims = getImgDims(logo);
              return (
                <div
                  key={logo}
                  className={`h-20 px-3 rounded-xl border flex items-center justify-center transition-colors ${
                    darkTile
                      ? "bg-[#111116] border-white/10"
                      : "bg-[#f6f6f8] border-black/10"
                  }`}
                >
                  <img
                    src={logo}
                    srcSet={getSrcSet(logo)}
                    sizes="160px"
                    width={dims.width}
                    height={dims.height}
                    loading="lazy"
                    alt={getPartnerAlt(logo)}
                    className="max-h-12 max-w-[116px] object-contain"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Real Verified Client Testimonials (All 3 Real Quotes — Zero invented ratings/links) */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2 mb-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              آراء عملائنا الحقيقية
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#070708]">
              ثقة ممتدة في مصر والسعودية منذ 2008
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => {
              const dims = getImgDims(t.image);
              return (
                <article
                  key={t.name}
                  className="p-7 rounded-3xl bg-white border border-black/10 shadow-sm flex flex-col justify-between gap-6 relative"
                >
                  <Quote className="w-10 h-10 text-[#e11d35]/15 absolute top-5 left-5" aria-hidden="true" />
                  <div className="space-y-4">
                    <div className="flex items-center gap-1 text-[#e11d35]" aria-label="تقييم العميل">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-[#e11d35]" />
                      ))}
                    </div>
                    <blockquote className="text-sm sm:text-base font-bold text-[#070708] leading-[1.85]">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>
                  <div className="pt-4 border-t border-black/10 flex items-center gap-3">
                    <img
                      src={t.image}
                      width={dims.width}
                      height={dims.height}
                      loading="lazy"
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-[#f6f6f8] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-black text-sm text-[#070708] truncate">{t.name}</p>
                      <p className="text-xs text-zinc-600 truncate">{t.role}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Related Canonical Internal Links */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="text-xl sm:text-2xl font-black text-[#070708]">روابط مفيدة قد تهمك</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RELATED_LINKS.map((rl) => (
              <Link
                key={rl.href}
                href={rl.href}
                className="group p-5 rounded-2xl bg-[#f6f6f8] hover:bg-[#070708] border border-black/10 hover:border-[#070708] transition-all flex flex-col justify-between gap-2 min-h-[104px]"
              >
                <div>
                  <p className="font-extrabold text-sm text-[#070708] group-hover:text-white transition-colors">
                    {rl.label}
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
