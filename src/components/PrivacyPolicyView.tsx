import Link from "next/link";
import { ArrowLeft, CheckCircle2, Mail, Phone, ShieldCheck } from "lucide-react";
import { KAYAN_BRAND } from "@/data/kayan-data";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const PRIVACY_SECTIONS = [
  {
    title: "البيانات التي نجمعها",
    items: [
      "بيانات تُرسلها طوعاً عبر نموذج التواصل: الاسم، رقم الهاتف، البريد الإلكتروني (اختياري)، الخدمة المطلوبة، ونص الرسالة.",
      "البيانات التي تشاركها معنا مباشرةً عبر واتساب أو الهاتف أو البريد الإلكتروني عند التواصل.",
      "بيانات تقنية أساسية يسجلها مزود الاستضافة مثل عنوان IP ونوع المتصفح وصفحات الزيارة لأغراض الأمان وتشخيص الأعطال.",
    ],
  },
  {
    title: "كيف نستخدم البيانات",
    items: [
      "الرد على استفساراتك وتجهيز عروض الأسعار ومتابعة مشروعك.",
      "تسليم الخدمات المطلوبة والتواصل الفني بشأنها.",
      "تحسين تجربة الموقع ومعالجة الأخطاء التقنية.",
      "لا نبيع بياناتك الشخصية أو نشاركها مع أطراف ثالثة لأغراض تسويقية.",
    ],
  },
  {
    title: "مشاركة البيانات",
    items: [
      "قد نستخدم مزودي خدمات موثوقين (مثل الاستضافة والبريد الإلكتروني) لأغراض تشغيل الموقع وتسليم الطلبات فقط.",
      "عند اختيارك متابعة الطلب عبر واتساب، تُفتح محادثة واتساب وتنطبق سياسة الخصوصية الخاصة بواتساب.",
      "قد تحتوي الصفحة على روابط خارجية (مثل خرائط جوجل أو المنصات الاجتماعية) لها سياسات خصوصية مستقلة.",
    ],
  },
  {
    title: "ملفات تعريف الارتباط والتتبّع",
    items: [
      "الموقع لا يتضمن حاليًا أدوات تتبع إعلانية مثل Google Analytics أو Meta Pixel.",
      "قد تستخدم خدمات الاستضافة أو خرائط جوجل ملفات تعريف ارتباط تقنية عند فتح روابط خارجية وفق سياساتها.",
    ],
  },
];

export default function PrivacyPolicyView() {
  return (
    <section className="py-14 sm:py-20 bg-white border-b border-black/8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="space-y-4">
          <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
            <span className="w-8 h-[2px] bg-[#b51226]" />
            الخصوصية وحماية البيانات
          </p>
          <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
            سياسة الخصوصية
          </h2>
          <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
            نحرص في كيان ميديا على خصوصية زوار موقعنا وعملائنا، وتوضح هذه الصفحة نوع البيانات
            التي نجمعها وكيفية استخدامها وحمايتها عند استخدامك للموقع أو التواصل معنا. باستخدامك
            للموقع أو إرسال طلب عبر النموذج فإنك توافق على الممارسات الموضحة أدناه.
          </p>
        </div>

        {PRIVACY_SECTIONS.map((sec) => (
          <div key={sec.title} className="space-y-4">
            <h3 className="text-xl font-extrabold text-[#070708] flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#b51226]" />
              {sec.title}
            </h3>
            <ul className="space-y-2.5">
              {sec.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 p-4 rounded-2xl bg-[#f6f6f8] border border-black/10"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#b51226] shrink-0 mt-0.5" />
                  <span className="text-sm text-zinc-800 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="p-6 sm:p-8 rounded-3xl bg-[#070708] text-white space-y-4">
          <h3 className="text-lg sm:text-xl font-black">حقوقك والتواصل معنا</h3>
          <p className="text-sm text-zinc-300 leading-relaxed">
            يمكنك طلب تعديل أو حذف بياناتك التي شاركتها معنا عبر قنوات التواصل الرسمية، وسنستجيب
            لطلبك في حدود المتطلبات التشغيلية والقانونية.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={`mailto:${KAYAN_BRAND.emailPrimary}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 hover:border-[#e11d35] text-xs sm:text-sm font-bold transition-colors"
            >
              <Mail className="w-4 h-4 text-[#e11d35]" />
              <span dir="ltr">{KAYAN_BRAND.emailPrimary}</span>
            </a>
            <a
              href={`tel:${KAYAN_BRAND.phone}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] border border-white/15 hover:border-[#e11d35] text-xs sm:text-sm font-bold transition-colors"
            >
              <Phone className="w-4 h-4 text-[#e11d35]" />
              <span dir="ltr">{KAYAN_BRAND.phone}</span>
            </a>
            <a
              href={`https://wa.me/${KAYAN_BRAND.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#007a52] hover:bg-[#006342] text-xs sm:text-sm font-bold transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              واتساب
            </a>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed pt-1">
            قد نحدّث هذه السياسة عند إضافة خدمات جديدة، ويُعد تاريخ آخر تحديث الظاهر أدناه هو
            النسخة السارية. آخر تحديث: ديسمبر 2026.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/أتصل-بنا/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#070708] hover:bg-[#e11d35] text-white text-sm font-bold transition-colors"
          >
            تواصل معنا
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <Link
            href="/طلب-عرض-سعر/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-black/15 hover:border-[#070708] text-[#070708] text-sm font-bold transition-colors"
          >
            طلب عرض سعر
          </Link>
        </div>
      </div>
    </section>
  );
}
