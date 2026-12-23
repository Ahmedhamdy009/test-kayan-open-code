"use client";

import { useState } from "react";
import { Phone, CheckCircle2, Copy, Check, Sparkles } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { KAYAN_BRAND } from "@/data/kayan-data";

const SERVICE_OPTIONS = [
  "تصميم موقع شركة احترافي",
  "متجر إلكتروني متكامل",
  "تحسين محركات البحث (SEO)",
  "تطبيق موبايل (iOS & Android)",
  "حملات تسويق إلكتروني",
  "هوية تجارية كاملة",
  "نظام إدارة أعمال (ERP / CRM)",
];

const SCALE_OPTIONS = [
  "مشروع جديد / ناشئ",
  "شركة قائمة وتريد التطوير",
  "مؤسسة كبرى / متعدد الفروع",
];

const TIMELINE_OPTIONS = ["عاجل (خلال أسبوعين)", "خلال شهر", "مرن (1–3 أشهر)"];

const MARKET_OPTIONS = ["مصر", "السعودية", "الإمارات والخليج", "دولي"];

export default function QuoteBuilder() {
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [scale, setScale] = useState(SCALE_OPTIONS[1]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [market, setMarket] = useState(MARKET_OPTIONS[0]);
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const briefMessage = [
    `مرحباً كيان ميديا، أرغب في طلب عرض سعر لمشروعي:`,
    `• الخدمة المطلوبة: ${service}`,
    `• حجم المشروع: ${scale}`,
    `• السوق المستهدف: ${market}`,
    `• الإطار الزمني: ${timeline}`,
    name.trim() ? `• الاسم / الشركة: ${name.trim()}` : null,
    notes.trim() ? `• تفاصيل إضافية: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
    briefMessage
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      id="quote-builder"
      className="py-14 sm:py-16 bg-[#0a0a0b] text-white border-y border-white/10 relative overflow-hidden"
    >
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#e11d35]/10 blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e11d35]/15 border border-[#e11d35]/30 text-[#ff6b7d] text-xs font-bold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            أداة تجهيز طلب عرض سعر فوري
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold leading-tight">
            <span className="text-[#e11d35]">اطلب مشروعك الآن</span> — جهّز ملخص احتياجك بسهولة
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg mt-4 leading-relaxed">
            اختر نوع الخدمة والمرحلة والسوق المستهدف لنجهّز لك ملخصاً دقيقاً يُرسل مباشرةً لفريق
            كيان ميديا عبر واتساب أو مكالمة.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Builder Controls */}
          <div className="lg:col-span-7 bg-[#121215] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-7">
            <div>
              <label className="block text-sm font-bold text-white mb-3">
                1. ما الخدمة الأساسية التي تحتاجها؟
              </label>
              <div className="flex flex-wrap gap-2">
                {SERVICE_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setService(opt)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                      service === opt
                        ? "bg-[#e11d35] border-[#e11d35] text-white shadow-lg shadow-[#e11d35]/20"
                        : "bg-white/[0.03] border-white/10 text-zinc-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-white mb-3">
                  2. حجم المشروع الحالي
                </label>
                <div className="space-y-2">
                  {SCALE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setScale(opt)}
                      className={`w-full text-right px-4 py-2.5 rounded-xl text-sm font-medium border flex items-center justify-between transition-all cursor-pointer ${
                        scale === opt
                          ? "bg-white/10 border-[#e11d35] text-white"
                          : "bg-white/[0.02] border-white/10 text-zinc-400 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      <span>{opt}</span>
                      {scale === opt && <CheckCircle2 className="w-4 h-4 text-[#e11d35]" />}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-white mb-3">
                  3. السوق المستهدف والوقت
                </label>
                <div className="flex flex-wrap gap-2 mb-4">
                  {MARKET_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setMarket(opt)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        market === opt
                          ? "bg-white text-[#0a0a0b] border-white"
                          : "bg-white/[0.02] border-white/10 text-zinc-400 hover:text-white"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {TIMELINE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setTimeline(opt)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        timeline === opt
                          ? "bg-[#e11d35]/20 border-[#e11d35] text-[#ff8a98]"
                          : "bg-white/[0.02] border-white/10 text-zinc-400 hover:text-white"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-2">
                  اسمك أو اسم الشركة (اختياري)
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: شركة النور للمقاولات"
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-[#e11d35] focus:outline-none text-sm text-white placeholder:text-zinc-600"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-400 mb-2">
                  رابط موقعك الحالي أو ملاحظة سريعة
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="اختياري — مثال: نريد متجر مع دفع وشحن"
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 focus:border-[#e11d35] focus:outline-none text-sm text-white placeholder:text-zinc-600"
                />
              </div>
            </div>
          </div>

          {/* Live Summary Card */}
          <div className="lg:col-span-5 bg-white text-[#0a0a0b] rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1.5 bg-[#e11d35]" />
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-xs font-bold text-[#b51226]">
                  ملخص الطلب الجاهز
                </p>
                <h3 className="text-xl font-extrabold mt-0.5">ابدأ المحادثة فوراً</h3>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs font-semibold transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    تم النسخ
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    نسخ
                  </>
                )}
              </button>
            </div>

            <div className="bg-[#f5f5f7] border border-zinc-200 rounded-2xl p-4 text-sm leading-relaxed space-y-2 mb-6">
              <p className="flex items-center justify-between gap-2">
                <span className="text-zinc-600">الخدمة:</span>
                <span className="font-bold text-left">{service}</span>
              </p>
              <p className="flex items-center justify-between gap-2">
                <span className="text-zinc-600">المرحلة:</span>
                <span className="font-bold text-left">{scale}</span>
              </p>
              <p className="flex items-center justify-between gap-2">
                <span className="text-zinc-600">السوق:</span>
                <span className="font-bold text-left">{market}</span>
              </p>
              <p className="flex items-center justify-between gap-2">
                <span className="text-zinc-600">الوقت المستهدف:</span>
                <span className="font-bold text-left">{timeline}</span>
              </p>
              {name.trim() && (
                <p className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-200">
                  <span className="text-zinc-600">الاسم / الشركة:</span>
                  <span className="font-bold text-left">{name.trim()}</span>
                </p>
              )}
              {notes.trim() && (
                <p className="pt-2 border-t border-zinc-200 text-xs text-zinc-700">
                  <span className="text-zinc-600 block mb-0.5">التفاصيل الإضافية:</span>
                  {notes.trim()}
                </p>
              )}
            </div>
            <p className="text-xs text-zinc-600 mb-4 -mt-3 leading-relaxed">
              تُحدد التكلفة الدقيقة والجدول الزمني بعد مراجعة ملخص طلبك — نسعد بالرد عليك خلال ساعات العمل الرسمية.
            </p>

            <div className="space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg"
              >
                <WhatsAppIcon className="w-5 h-5" />
                أرسل هذا الملخص عبر واتساب الآن
              </a>
              <a
                href={`tel:${KAYAN_BRAND.phone}`}
                className="w-full py-3.5 px-5 rounded-xl bg-[#0a0a0b] hover:bg-[#e11d35] text-white font-bold text-sm flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4" />
                أو اتصل بنا مباشرةً: <span dir="ltr">{KAYAN_BRAND.phone}</span>
              </a>
            </div>
            <p className="text-xs text-zinc-600 text-center mt-4">
              اطلب تحليل موقعك مجاناً — تختلف التكلفة بناءً على حجم المشروع والمميزات المطلوبة.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
