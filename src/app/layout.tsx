import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Cairo } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingDock from "@/components/FloatingDock";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { KAYAN_BRAND } from "@/data/kayan-data";

const ibmArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

function resolveSiteUrl(): string {
  const clean = (value: string) =>
    value.replace(/^https?:\/\//, "").replace(/\/+$/, "");

  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  // Vercel exposes the stable production domain of the project here (e.g.
  // kayan-media-test.vercel.app on preview, or the custom domain in production),
  // unlike VERCEL_URL which is deployment-specific.
  const projectProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (projectProduction) return `https://${clean(projectProduction)}`;

  const deploymentUrl = process.env.VERCEL_URL?.trim();
  if (deploymentUrl) return `https://${clean(deploymentUrl)}`;

  return KAYAN_BRAND.domain;
}

export const metadata: Metadata = {
  metadataBase: new URL(resolveSiteUrl()),
  title: {
    default: "أفضل شركة تصميم مواقع في مصر والسعودية | كيان ميديا",
    template: "%s | كيان ميديا",
  },
  description:
    "كيان ميديا شركة رائدة في تصميم المواقع والمتاجر الإلكترونية وبرمجة التطبيقات وتحسين محركات البحث (SEO) في مصر والسعودية منذ 2008. اطلب عرض سعر لمشروعك أو اتصل الآن للاستشارة.",
  keywords: [
    "تصميم مواقع",
    "شركة تصميم مواقع في مصر",
    "كيان ميديا",
    "تحسين محركات البحث",
    "سيو",
    "متاجر إلكترونية",
    "برمجة تطبيقات",
    "تسويق إلكتروني",
    "هوية تجارية",
  ],
  alternates: {
    canonical: `${KAYAN_BRAND.domain}/`,
  },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: `${KAYAN_BRAND.domain}/`,
    siteName: KAYAN_BRAND.name,
    title: "أفضل شركة تصميم مواقع في مصر والسعودية | كيان ميديا",
    description:
      "حلول رقمية متكاملة: تصميم مواقع، متاجر إلكترونية، سيو، تطبيقات موبايل، وتسويق إلكتروني منذ 2008.",
    images: [
      {
        url: "/og/kayan-share.jpg",
        width: 1200,
        height: 630,
        alt: "كيان ميديا — تصميم مواقع ومتاجر إلكترونية وسيو منذ 2008",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "أفضل شركة تصميم مواقع في مصر والسعودية | كيان ميديا",
    description:
      "حلول رقمية متكاملة: تصميم مواقع، متاجر إلكترونية، سيو، تطبيقات موبايل، وتسويق إلكتروني منذ 2008.",
    images: ["/og/kayan-share.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: KAYAN_BRAND.faviconUrl,
    apple: KAYAN_BRAND.faviconUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: KAYAN_BRAND.name,
    alternateName: KAYAN_BRAND.nameEn,
    url: KAYAN_BRAND.domain,
    logo: KAYAN_BRAND.logoUrl,
    foundingDate: "2008",
    sameAs: KAYAN_BRAND.social.map((s) => s.url),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: KAYAN_BRAND.phoneIntl,
      contactType: "sales",
      areaServed: ["EG", "SA", "AE"],
      availableLanguage: ["Arabic", "English"],
    },
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "2 محسن رشدي، مدينة نصر، أمام معهد الألسن",
        addressLocality: "القاهرة",
        addressCountry: "EG",
      },
      {
        "@type": "PostalAddress",
        streetAddress: "11/3 شارع الجزائر، المعادي",
        addressLocality: "القاهرة",
        addressCountry: "EG",
      },
    ],
  };

  return (
    <html lang="ar" dir="rtl" className={`${ibmArabic.variable} ${cairo.variable}`}>
      <body className="antialiased bg-white text-[#0a0a0b] min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#e11d35] focus:text-white focus:font-bold"
        >
          تخطَّ إلى المحتوى الرئيسي
        </a>
        <ScrollProgressBar />
        <Navbar />
        <main id="main-content" className="flex-1 pt-[72px] lg:pt-[108px]">{children}</main>
        <Footer />
        <FloatingDock />
      </body>
    </html>
  );
}
