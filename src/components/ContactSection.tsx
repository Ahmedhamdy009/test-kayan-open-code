"use client";

import { useState, FormEvent } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { KAYAN_BRAND } from "@/data/kayan-data";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const BRANCH_MAPS = [
  "https://www.google.com/maps/search/?api=1&query=2+%D9%85%D8%AD%D8%B3%D9%86+%D8%B1%D8%B4%D8%AF%D9%8A+%D9%85%D8%AF%D9%8A%D9%86%D8%A9+%D9%86%D8%B5%D8%B1+%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9",
  "https://www.google.com/maps/search/?api=1&query=11%2F3+%D8%B4%D8%A7%D8%B1%D8%B9+%D8%A7%D9%84%D8%AC%D8%B2%D8%A7%D8%A6%D8%B1+%D8%A7%D9%84%D9%85%D8%B9%D8%A7%D8%AF%D9%8A+%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9",
];

export default function ContactSection({
  titleLead = "هل لديك فكرة مشروع؟",
  titleHighlight = "لنحوّلها إلى واقع",
  intro,
}: {
  titleLead?: string;
  titleHighlight?: string;
  intro?: string;
} = {}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("تصميم وتطوير المواقع");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [result, setResult] = useState<{
    deliveredByEmail: boolean;
    message: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (name.trim().length < 2) {
      setErrorMsg("يرجى إدخال اسمك بالكامل.");
      return;
    }
    if (!/^[\d+\s()-]{7,20}$/.test(phone.trim())) {
      setErrorMsg("يرجى إدخال رقم هاتف أو واتساب صحيح.");
      return;
    }

    setLoading(true);
    try {
      const resp = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, service, message }),
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        setErrorMsg(data.error || "تعذر إرسال الطلب، يرجى المحاولة مرة أخرى.");
        return;
      }
      setResult({
        deliveredByEmail: Boolean(data.deliveredByEmail),
        message: data.message,
      });
    } catch {
      setErrorMsg("حدث خطأ في الاتصال. يمكنك مراسلتنا مباشرةً عبر واتساب أو الهاتف.");
    } finally {
      setLoading(false);
    }
  };

  const whatsappDirectUrl = `https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
    [
      "مرحباً كيان ميديا،",
      `الاسم: ${name}`,
      `الهاتف: ${phone}`,
      email ? `البريد: ${email}` : null,
      `الخدمة: ${service}`,
      `الرسالة: ${message || "أرغب في التواصل للاستشارة وعرض السعر."}`,
    ]
      .filter(Boolean)
      .join("\n")
  )}`;

  return (
    <section
      id="contact"
      className="py-14 sm:py-16 bg-editorial-dark bg-[#070708] text-white relative overflow-hidden"
    >
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-[#e11d35]/12 rounded-full blur-[130px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Info column */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#ff6b7d] mb-3">
                <span className="w-6 h-[2px] bg-[#e11d35]" />
                تواصل معنا الآن
              </span>
              <h2 className="text-3xl sm:text-5xl font-black leading-tight text-white">
                {titleLead}{" "}
                {titleHighlight && <span className="text-[#e11d35]">{titleHighlight}</span>}
              </h2>
              <p className="text-zinc-300 mt-4 leading-relaxed">
                {intro ||
                  "لمزيد من المعلومات والاستفسارات يرجى التواصل معنا — نسعد بالرد عليك خلال ساعات العمل الرسمية: السبت – الخميس من 9:00 صباحاً حتى 6:00 مساءً."}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${KAYAN_BRAND.phone}`}
                className="flex-1 py-3.5 px-5 rounded-xl bg-white hover:bg-zinc-200 text-[#070708] font-extrabold text-sm flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4 text-[#e11d35]" />
                اتصل: <span dir="ltr">{KAYAN_BRAND.phone}</span>
              </a>
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3.5 px-5 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white font-bold text-sm flex items-center justify-center gap-2 transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
                واتساب مباشر
              </a>
            </div>

            <div className="space-y-4">
              {KAYAN_BRAND.branches.map((br, i) => (
                <div
                  key={br.title}
                  className="bg-white/[0.04] border border-white/12 rounded-2xl p-5 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-extrabold text-white text-base">{br.title}</h3>
                    <a
                      href={BRANCH_MAPS[i] || BRANCH_MAPS[0]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#ff8a98] hover:text-white inline-flex items-center gap-1.5 shrink-0 transition-colors min-h-[40px] py-2 px-1"
                    >
                      الخريطة
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <p className="text-sm text-zinc-200 flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#e11d35] shrink-0 mt-0.5" />
                    <span>{br.address}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-zinc-300">
                    <a
                      href={`mailto:${br.email}`}
                      className="inline-flex items-center gap-1.5 hover:text-white min-h-[40px] py-2"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#e11d35]" />
                      <span dir="ltr">{br.email}</span>
                    </a>
                    <span className="flex items-center gap-1.5 text-zinc-300">
                      <Clock className="w-3.5 h-3.5 text-[#e11d35]" />
                      {br.hours}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Honest Validated Message Form */}
          <div className="lg:col-span-7 bg-white text-[#070708] rounded-3xl p-6 sm:p-10 shadow-2xl">
            <h3 className="text-2xl font-black mb-1">أرسل لنا رسالة</h3>
            <p className="text-sm text-zinc-600 mb-6">
              املأ النموذج وسيتواصل معك فريقنا خلال ساعات العمل الرسمية (السبت – الخميس، 9:00 صباحاً – 6:00 مساءً).
            </p>

            {result ? (
              <div
                className={`rounded-2xl p-6 text-center space-y-4 border ${
                  result.deliveredByEmail
                    ? "bg-emerald-50 border-emerald-200"
                    : "bg-zinc-50 border-zinc-300"
                }`}
              >
                {result.deliveredByEmail ? (
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                ) : (
                  <WhatsAppIcon className="w-12 h-12 text-[#e11d35] mx-auto" />
                )}
                <h4 className="text-xl font-black text-[#070708]">
                  {result.deliveredByEmail
                    ? "وصلتنا رسالتك بنجاح"
                    : "طلبك جاهز للإرسال الآن"}
                </h4>
                <p className="text-sm text-zinc-700 leading-relaxed max-w-md mx-auto">
                  {result.message}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-6 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    إرسال التفاصيل عبر واتساب
                  </a>
                  <a
                    href={`tel:${KAYAN_BRAND.phone}`}
                    className="py-3 px-6 rounded-xl bg-[#070708] hover:bg-[#e11d35] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    اتصال مباشر
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setResult(null);
                    setName("");
                    setPhone("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="text-xs font-bold text-zinc-500 hover:text-[#070708] underline cursor-pointer"
                >
                  إرسال رسالة جديدة
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {errorMsg && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-semibold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-bold text-[#070708] mb-1.5"
                    >
                      الاسم بالكامل <span className="text-[#e11d35]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="اكتب اسمك الكريم"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#f6f6f8] border border-zinc-300 focus:border-[#e11d35] focus:bg-white focus:outline-none text-sm transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-bold text-[#070708] mb-1.5"
                    >
                      رقم الهاتف أو واتساب <span className="text-[#e11d35]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01xxxxxxxxx"
                      dir="ltr"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#f6f6f8] border border-zinc-300 focus:border-[#e11d35] focus:bg-white focus:outline-none text-sm text-right transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-bold text-[#070708] mb-1.5"
                    >
                      البريد الإلكتروني (اختياري)
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      dir="ltr"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#f6f6f8] border border-zinc-300 focus:border-[#e11d35] focus:bg-white focus:outline-none text-sm text-right transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-bold text-[#070708] mb-1.5"
                    >
                      الخدمة المطلوبة
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#f6f6f8] border border-zinc-300 focus:border-[#e11d35] focus:bg-white focus:outline-none text-sm transition-colors"
                    >
                      <option>تصميم وتطوير المواقع</option>
                      <option>المتاجر الإلكترونية</option>
                      <option>تحسين محركات البحث (SEO)</option>
                      <option>برمجة تطبيقات الموبايل</option>
                      <option>التسويق الإلكتروني</option>
                      <option>تصميم الهويات التجارية</option>
                      <option>أنظمة إدارة الأعمال (ERP / CRM)</option>
                      <option>الاستضافة والدعم الفني</option>
                      <option>استشارة عامة / سؤال</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-bold text-[#070708] mb-1.5"
                  >
                    تفاصيل مشروعك أو سؤالك
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="اكتب لنا نبذة مختصرة عن نشاطك أو ما تحتاجه..."
                    className="w-full px-4 py-3.5 rounded-xl bg-[#f6f6f8] border border-zinc-300 focus:border-[#e11d35] focus:bg-white focus:outline-none text-sm resize-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 rounded-xl bg-[#e11d35] hover:bg-[#be1227] disabled:opacity-60 text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-[#e11d35]/25 transition-all cursor-pointer"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      جاري تجهيز الطلب...
                    </>
                  ) : (
                    <>
                      <WhatsAppIcon className="w-4 h-4" />
                      متابعة الطلب عبر واتساب
                    </>
                  )}
                </button>
                <p className="text-[11px] sm:text-xs text-zinc-500 text-center leading-relaxed">
                  سيتم تسجيل طلبك، ثم يظهر لك زر لإتمام المحادثة عبر واتساب بضغطة واحدة.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
