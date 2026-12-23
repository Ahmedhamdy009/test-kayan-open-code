import Link from "next/link";
import { Phone, Mail, MapPin, ArrowLeft, ShieldCheck } from "lucide-react";
import { KAYAN_BRAND, KAYAN_SERVICES, PAYMENT_INTEGRATIONS } from "@/data/kayan-data";
import { getImgDims } from "@/data/image-dims";
import { PaymentLogoMark } from "@/components/PaymentLogos";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export default function Footer() {
  return (
    <footer className="bg-[#070708] text-zinc-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-24 lg:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src={KAYAN_BRAND.logoDarkUrl}
                width={getImgDims(KAYAN_BRAND.logoDarkUrl).width}
                height={getImgDims(KAYAN_BRAND.logoDarkUrl).height}
                alt={KAYAN_BRAND.name}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              شركة رائدة في تصميم المواقع والمتاجر الإلكترونية وبرمجة التطبيقات وتحسين محركات
              البحث منذ عام 2008. نبني منصات رقمية عالية الأداء ترفع مبيعات شركتك وتثبت حضورك في
              مصر والسعودية.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`tel:${KAYAN_BRAND.phone}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white text-xs font-bold transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                اتصل للاستشارة
              </a>
              <a
                href={`https://wa.me/${KAYAN_BRAND.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/15 hover:border-emerald-500/60 hover:text-emerald-400 text-white text-xs font-bold transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                راسلنا واتساب
              </a>
            </div>
          </div>

          {/* Quick links (exact preserved slugs) */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#e11d35]" />
              روابط أساسية
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="/تصميم-مواقع-انترنت/" className="hover:text-white transition-colors">
                  من نحن
                </Link>
              </li>
              <li>
                <Link href="/خدماتنا/" className="hover:text-white transition-colors">
                  خدماتنا
                </Link>
              </li>
              <li>
                <Link href="/عروض-تصميم-مواقع-الانترنت/" className="hover:text-white transition-colors">
                  عروض تصميم المواقع
                </Link>
              </li>
              <li>
                <Link href="/سابقة-الاعمال/" className="hover:text-white transition-colors">
                  سابقة الأعمال
                </Link>
              </li>
              <li>
                <Link href="/أفضل-شركات-تصميم-مواقع-انترنت/" className="hover:text-white transition-colors">
                  المقالات والدليل
                </Link>
              </li>
              <li>
                <Link href="/الأسئلة-الشائعة/" className="hover:text-white transition-colors">
                  الأسئلة الشائعة
                </Link>
              </li>
              <li>
                <Link href="/أتصل-بنا/" className="hover:text-white transition-colors">
                  تواصل معنا
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#e11d35]" />
              خدماتنا المتكاملة
            </h4>
            <ul className="space-y-2.5 text-sm">
              {KAYAN_SERVICES.map((srv) => (
                <li key={srv.id}>
                  <Link
                    href={srv.href}
                    className="hover:text-white transition-colors flex items-center justify-between group"
                  >
                    <span>{srv.title}</span>
                    <ArrowLeft className="w-3 h-3 opacity-0 group-hover:opacity-100 text-[#e11d35] transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-bold text-sm mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#e11d35]" />
              فروعنا وبيانات التواصل
            </h4>
            {KAYAN_BRAND.branches.map((br) => (
              <div key={br.title} className="text-xs space-y-1">
                <p className="text-white font-semibold">{br.title}</p>
                <p className="text-zinc-400 flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#e11d35] shrink-0 mt-0.5" />
                  <span>{br.address}</span>
                </p>
              </div>
            ))}
            <div className="pt-2 space-y-2 text-sm">
              <a
                href={`tel:${KAYAN_BRAND.phone}`}
                className="flex items-center gap-2 text-white hover:text-[#e11d35] transition-colors font-semibold"
              >
                <Phone className="w-4 h-4 text-[#e11d35]" />
                <span dir="ltr">{KAYAN_BRAND.phone}</span>
              </a>
              <a
                href={`mailto:${KAYAN_BRAND.emailPrimary}`}
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#e11d35]" />
                <span dir="ltr">{KAYAN_BRAND.emailPrimary}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Trusted payment & integration strip inside footer */}
        <div className="py-5 border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold text-zinc-300">
            <ShieldCheck className="w-4 h-4 text-[#e11d35]" />
            <span>بوابات الدفع والتقسيط المعتمدة للتكامل:</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {PAYMENT_INTEGRATIONS.map((pg) => (
              <span
                key={pg}
                className="inline-flex items-center justify-center h-9 px-3 rounded-lg bg-white border border-white/20 shadow-sm"
              >
                <PaymentLogoMark name={pg} size="sm" />
              </span>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-300">
          <p>
            © {new Date().getFullYear()} كيان ميديا للحلول الرقمية وتصميم المواقع. جميع الحقوق
            محفوظة.
          </p>
          <div className="flex items-center gap-5">
            {KAYAN_BRAND.social.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {s.label}
              </a>
            ))}
            <Link href="/طلب-عرض-سعر/" className="text-[#ff6b7d] font-semibold hover:text-white transition-colors">
              اطلب عرض سعر
            </Link>
            <Link href="/سياسة-الخصوصية/" className="hover:text-white transition-colors">
              سياسة الخصوصية
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
