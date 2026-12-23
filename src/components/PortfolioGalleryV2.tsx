"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  MessageCircle,
  X,
  Maximize2,
  MapPin,
  Search,
  LayoutGrid,
  List,
  Smartphone,
  Monitor,
  CheckCircle2,
  Globe,
  Sparkles,
  ChevronDown,
  Lock,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { KAYAN_BRAND, KAYAN_PROJECT_COUNT } from "@/data/kayan-data";
import { getImgDims, getSrcSet } from "@/data/image-dims";

export interface CuratedProject {
  id: string;
  path: string;
  title: string;
  domain: string;
  liveUrl: string;
  image: string;
  category: "فنادق وسياحة" | "تعليم وأكاديميات" | "متاجر ومنصات" | "مقاولات وعقارات" | "مواقع شركات" | "خدمات ونقل";
  market: "مصر" | "السعودية" | "دولي";
  scope: string;
  highlight: string;
  featured?: boolean;
}

// Curated, deduplicated showcase using 100% REAL screenshots & live URLs from kayanmedia.com
// (All original archive URL paths remain untouched and preserved in kayan-seo-routes.json)
const SHOWCASE_PROJECTS: CuratedProject[] = [
  {
    id: "rknthmin",
    path: "سابقة أعمالنا/الركن-الثمين",
    title: "الركن الثمين للمجوهرات والذهب",
    domain: "rknthmin.com.sa",
    liveUrl: "https://rknthmin.com.sa/",
    image: "/images/wp/rknthmin-866fa962.webp",
    category: "متاجر ومنصات",
    market: "السعودية",
    scope: "موقع عرض تشكيلات المجوهرات والذهب",
    highlight: "تصميم أنيق يبرز تشكيلات المجوهرات والذهب",
  },
  {
    id: "snoodhotels",
    path: "سابقة أعمالنا/شـركة-سـنود-الفندقية",
    title: "شركة سنود الفندقية",
    domain: "snoodhotels.sa",
    liveUrl: "https://www.snoodhotels.sa/",
    image: "/images/projects/snoodhotels.webp",
    category: "فنادق وسياحة",
    market: "السعودية",
    scope: "منصة ضيافة وفنادق فاخرة + تهيئة SEO",
    highlight: "واجهة راقية لعرض الفروع والأجنحة وحجوزات مباشرة",
  },
  {
    id: "elmishkah",
    path: "سابقة أعمالنا/مؤسسة-المشكاة-للنجف-والفيرفورجيه",
    title: "مؤسسة المشكاة للنجف والفيرفورجيه",
    domain: "elmishkah.com",
    liveUrl: "https://elmishkah.com/",
    image: "/images/projects/elmishkah.webp",
    category: "متاجر ومنصات",
    market: "مصر",
    scope: "متجر إلكتروني متكامل وهوية عرض منتجات",
    highlight: "تصنيف ذكي للمنتجات وتجربة شراء سريعة عبر الجوال",
  },
  {
    id: "alfanar",
    path: "سابقة أعمالنا/جامعه-الفنار-بالاسكندريه-تصميم-مواقع",
    title: "جامعة الفنار بالإسكندرية",
    domain: "alfanaruniversity.com",
    liveUrl: "https://alfanaruniversity.com/",
    image: "/images/wp/kayan-fanar-642fe97a.webp",
    category: "تعليم وأكاديميات",
    market: "مصر",
    scope: "بوابة جامعية متكاملة وإدارة برامج تعليمية",
    highlight: "هيكلة أكاديمية واضحة لتسجيل الطلاب واستعراض الكليات",
  },
  {
    id: "london-academy",
    path: "سابقة أعمالنا/أكاديميه-لندن-للدورات-التدريبيه",
    title: "أكاديمية لندن للدورات التدريبية",
    domain: "lcentre.co.uk",
    liveUrl: "https://lcentre.co.uk/",
    image: "/images/projects/lcentre.webp",
    category: "تعليم وأكاديميات",
    market: "دولي",
    scope: "منصة تدريب دولية وحجز دورات — المملكة المتحدة",
    highlight: "تصميم مؤسسي عالمي يخدم طلاب أوروبا والشرق الأوسط",
  },
  {
    id: "3omrtk",
    path: "سابقة أعمالنا/شركة-عمرتك-لبرامج-الحج-والعمرة",
    title: "شركة عمرتك لبرامج الحج والعمرة",
    domain: "3omrtk.com",
    liveUrl: "https://3omrtk.com/",
    image: "/images/wp/modified_image-11-e96cf269.webp",
    category: "فنادق وسياحة",
    market: "مصر",
    scope: "منصة سياحة دينية وحجز باقات العمرة والحج",
    highlight: "مقارنة باقات سهلة وربط مباشر بواتساب لسرعة الحجز",
    featured: true,
  },
  {
    id: "audiomisr",
    path: "سابقة أعمالنا/audiomisr",
    title: "أوديو مصر — AudioMisr",
    domain: "audiomisr.com",
    liveUrl: "https://www.audiomisr.com/",
    image: "/images/projects/audiomisr.webp",
    category: "متاجر ومنصات",
    market: "مصر",
    scope: "متجر ومنصة منتجات صوتية متخصصة",
    highlight: "سرعة تصفح عالية وتصنيفات تقنية واضحة للعملاء",
  },
  {
    id: "almays",
    path: "سابقة أعمالنا/الميس-التموين-والإعاشة",
    title: "شركة الميس للتموين والإعاشة",
    domain: "almays.com.sa",
    liveUrl: "https://almays.com.sa/",
    image: "/images/projects/almays.webp",
    category: "مواقع شركات",
    market: "السعودية",
    scope: "موقع مؤسسي B2B + تصدر محركات البحث",
    highlight: "استقطاب عقود التموين والإعاشة للشركات والمؤسسات",
  },
  {
    id: "tfasil",
    path: "سابقة أعمالنا/مؤسسة-تفاصيل-المعمار-الحديث",
    title: "مؤسسة تفاصيل المعمار الحديث",
    domain: "tfasilalmeamar.com",
    liveUrl: "http://tfasilalmeamar.com/",
    image: "/images/projects/tfasil.webp",
    category: "مقاولات وعقارات",
    market: "السعودية",
    scope: "موقع شركة مقاولات وهندسة معمارية",
    highlight: "عرض المشاريع المنفذة وطلب عروض الأسعار بوضوح",
    featured: true,
  },
  {
    id: "ips-eg",
    path: "سابقة أعمالنا/i-p-s-petroleum-services",
    title: "آي بي إس للخدمات البترولية",
    domain: "ips-eg.org",
    liveUrl: "https://ips-eg.org/",
    image: "/images/projects/ips-eg.webp",
    category: "مواقع شركات",
    market: "مصر",
    scope: "بوابة مؤسسية لقطاع البترول والطاقة",
    highlight: "مظهر دولي رصين يعكس معايير السلامة والكفاءة",
    featured: true,
  },
  {
    id: "elzaharna",
    path: "سابقة أعمالنا/el-zaharna-group",
    title: "مجموعة الزهرنة جروب",
    domain: "elzaharna.com",
    liveUrl: "https://elzaharna.com/",
    image: "/images/projects/elzaharna.webp",
    category: "مقاولات وعقارات",
    market: "مصر",
    scope: "موقع مجموعة شركات متعددة الأنشطة",
    highlight: "توحيد هوية المجموعة وشركاتها التابعة في منصة واحدة",
    featured: true,
  },
  {
    id: "enfil-hotel",
    path: "سابقة أعمالنا/برمجه-موقع-وتطبيق-فندق-إنفيل-المملك",
    title: "فندق إنفيل — موقع وتطبيق",
    domain: "next-nivel.vercel.app",
    liveUrl: "https://next-nivel.vercel.app/",
    image: "/images/wp/modified_image-7-36bc45de.webp",
    category: "فنادق وسياحة",
    market: "السعودية",
    scope: "تصميم وبرمجة موقع وتطبيق حجز فندقي حديث",
    highlight: "تجربة ويب سريعة ومتجاوبة بالكامل مع الهواتف",
  },
  {
    id: "roof-hotels",
    path: "سابقة أعمالنا/تصميم-وبرمجه-مواقع-انترنت-فنادق-في-الس",
    title: "فنادق روف — Roof Hotels",
    domain: "roofhotel.net",
    liveUrl: "https://roofhotel.net/",
    image: "/images/projects/roofhotels.webp",
    category: "فنادق وسياحة",
    market: "السعودية",
    scope: "موقع سلسلة فنادق وإدارة حجوزات",
    highlight: "تصفح مريح للغرف والخدمات وزيادة الحجز المباشر",
    featured: true,
  },
  {
    id: "newlevel-hotels",
    path: "سابقة أعمالنا/فنادق-نيو-ليفيل",
    title: "فنادق نيو ليفيل",
    domain: "newlevelhotels.com",
    liveUrl: "https://newlevelhotels.com/",
    image: "/images/wp/modified_image-3-6b9336bb.webp",
    category: "فنادق وسياحة",
    market: "السعودية",
    scope: "موقع ضيافة عصري وهوية فندقية رقمية",
    highlight: "عرض بصري فخم يعزز موثوقية العلامة التجارية",
  },
  {
    id: "dr-phi",
    path: "سابقة أعمالنا/متجر-dr-phi",
    title: "متجر دكتور فاي — Dr. Phi",
    domain: "dr-phi.com",
    liveUrl: "https://dr-phi.com/",
    image: "/images/wp/capture-5-e8343145.webp",
    category: "متاجر ومنصات",
    market: "مصر",
    scope: "متجر إلكتروني لمنتجات العناية والتجميل",
    highlight: "تصميم جذاب يبرز العروض ويسرّع إتمام الطلب",
    featured: true,
  },
  {
    id: "alcoarabia",
    path: "سابقة أعمالنا/الكو-العربية-للمصاعد",
    title: "شركة ألكو العربية للمصاعد",
    domain: "alcoarabia.com",
    liveUrl: "https://alcoarabia.com/",
    image: "/images/wp/6-3a1f77d7.webp",
    category: "مقاولات وعقارات",
    market: "السعودية",
    scope: "موقع هندسي لقطاع المصاعد والصيانة",
    highlight: "تنظيم كتالوج المصاعد وباقات الصيانة وطلب المعاينة",
  },
  {
    id: "art-sys",
    path: "سابقة أعمالنا/شركة-أرت-كمبيوتر-سيستمز-أند-تكنولوجي",
    title: "شركة آرت كمبيوتر سيستمز",
    domain: "art-sys.com",
    liveUrl: "https://art-sys.com/",
    image: "/images/wp/12-09d5dea6.webp",
    category: "مواقع شركات",
    market: "مصر",
    scope: "موقع شركة تقنية وأنظمة حاسوبية",
    highlight: "عرض واضح للحلول التقنية وخدمات الشركات",
  },
  {
    id: "inmisr",
    path: "سابقة أعمالنا/ان-مصر-دوت-كوم",
    title: "منصة إن مصر دوت كوم",
    domain: "inmisr.com",
    liveUrl: "https://inmisr.com/",
    image: "/images/wp/20-72a7bcd8.webp",
    category: "متاجر ومنصات",
    market: "مصر",
    scope: "برمجة منصة ومتجر إلكتروني متكامل",
    highlight: "بنية سريعة ومهيأة للنمو واستيعاب آلاف المنتجات",
  },
  {
    id: "unique-interior",
    path: "سابقة أعمالنا/شركة-unique-للتصميم-الداخلي",
    title: "شركة Unique للتصميم الداخلي",
    domain: "unique-interiordesign.com",
    liveUrl: "https://unique-interiordesign.com/",
    image: "/images/wp/modified_image-13-46521642.webp",
    category: "مقاولات وعقارات",
    market: "مصر",
    scope: "معرض أعمال ديكور وتصميم داخلي فاخر",
    highlight: "إبراز التفاصيل البصرية وجودة التشطيبات الراقية",
  },
  {
    id: "covering-eg",
    path: "سابقة أعمالنا/كافرينج-لتوريد-السيارات",
    title: "كافرينج لتوريد السيارات",
    domain: "covering-eg.com",
    liveUrl: "https://covering-eg.com/",
    image: "/images/wp/modified_image-8-dc3bc382.webp",
    category: "مواقع شركات",
    market: "مصر",
    scope: "منصة عرض وتوريد سيارات للشركات والأفراد",
    highlight: "واجهة احترافية لتصفح الطرازات وطلب التعاقد",
  },
  {
    id: "infinity-legalists",
    path: "سابقة أعمالنا/مجموعة-قانونيون-بلا-حدود",
    title: "مجموعة قانونيون بلا حدود",
    domain: "infinity-legalists.com",
    liveUrl: "https://infinity-legalists.com/",
    image: "/images/wp/2-3a7d31a7.webp",
    category: "مواقع شركات",
    market: "مصر",
    scope: "موقع استشارات قانونية ومقالات تخصصية",
    highlight: "توزيع واضح للتخصصات القانونية وحجز استشارة سريعة",
  },
  {
    id: "mostshark",
    path: "سابقة أعمالنا/مؤسسه-مستشارك-للاستشارات-القانونيه-2",
    title: "مؤسسة مستشارك للاستشارات القانونية",
    domain: "mostshark-exp.com",
    liveUrl: "https://mostshark-exp.com/",
    image: "/images/wp/modified_image-6-af5a97f4.webp",
    category: "مواقع شركات",
    market: "السعودية",
    scope: "موقع مكتب استشارات قانونية + سيو",
    highlight: "بناء موثوقية عالية وسهولة تواصل مباشر مع المستشار",
  },
  {
    id: "xtrem-vision",
    path: "سابقة أعمالنا/اكستريم-لمنتجات-الفنادق",
    title: "إكستريم لمنتجات وتجهيزات الفنادق",
    domain: "xtrem-vision.com",
    liveUrl: "https://xtrem-vision.com/",
    image: "/images/wp/capture-14-228a8ca3.webp",
    category: "متاجر ومنصات",
    market: "مصر",
    scope: "كتالوج ومنصة توريد تجهيزات فندقية B2B",
    highlight: "تسهيل طلبات الجملة والتوريد للمشروعات السياحية",
  },
  {
    id: "sastraining",
    path: "سابقة أعمالنا/منصة-ساس-للتدريب-والتطوير",
    title: "منصة ساس للتدريب والتطوير",
    domain: "sastraining.net",
    liveUrl: "https://sastraining.net/",
    image: "/images/wp/modified_image-7-68d12788.webp",
    category: "تعليم وأكاديميات",
    market: "السعودية",
    scope: "منصة تدريب مهني وتطوير شركات",
    highlight: "عرض البرامج التدريبية ونموذج تسجيل مباشر",
  },
  {
    id: "igcloud",
    path: "سابقة أعمالنا/شركة-ig-cloud-للتدريب-والتأهيل",
    title: "شركة IG Cloud للتدريب والتأهيل",
    domain: "igcloud.online",
    liveUrl: "https://igcloud.online/",
    image: "/images/wp/modified_image-1-83585050.webp",
    category: "تعليم وأكاديميات",
    market: "دولي",
    scope: "أكاديمية تدريب تقني وسحابي",
    highlight: "تنظيم المسارات التقنية وتجربة تسجيل سهلة",
  },
  {
    id: "bunyain",
    path: "سابقة أعمالنا/تصميم-مواقع-انترنت",
    title: "مجموعة بنيان للمقاولات والتطوير",
    domain: "bunyain.com",
    liveUrl: "https://bunyain.com/",
    image: "/images/wp/kayan-bonyan-901087f9.webp",
    category: "مقاولات وعقارات",
    market: "السعودية",
    scope: "موقع هندسي ومقاولات عامة",
    highlight: "تصميم مؤسسي يبرز المشاريع الكبرى والقدرات الفنية",
  },
  {
    id: "alsbei",
    path: "سابقة أعمالنا/مؤسسة-السبيعي-للمقاولات",
    title: "مؤسسة إتقان للترميم والمقاولات (السبيعي)",
    domain: "alsbei.com",
    liveUrl: "https://alsbei.com/",
    image: "/images/wp/capture-3-9049d8bd.webp",
    category: "مقاولات وعقارات",
    market: "السعودية",
    scope: "موقع شركة مقاولات وتطوير عمراني",
    highlight: "عرض واضح للخدمات واستقبال طلبات المناقصات",
  },
  {
    id: "rsoceg",
    path: "سابقة أعمالنا/golden-westen-ready-mix-contracting-est",
    title: "Golden Westen Ready Mix Contracting",
    domain: "rsoceg.com",
    liveUrl: "https://rsoceg.com/",
    image: "/images/wp/8-d280315e.webp",
    category: "مقاولات وعقارات",
    market: "السعودية",
    scope: "موقع شركة خرسانة جاهزة ومقاولات",
    highlight: "واجهة احترافية متوافقة مع معايير الشركات الصناعية",
  },
  {
    id: "el-diyar",
    path: "سابقة أعمالنا/مؤسسة-ابراهيم-الشمري-للمقاولات",
    title: "مؤسسة إبراهيم الشمري للمقاولات",
    domain: "darkcyan-weasel-885492.hostingersite.com",
    liveUrl: "https://darkcyan-weasel-885492.hostingersite.com/",
    image: "/images/wp/capture-13-ef6974d4.webp",
    category: "مقاولات وعقارات",
    market: "السعودية",
    scope: "موقع مقاولات عامة + تهيئة سيو محلي",
    highlight: "زيادة الاستفسارات المباشرة عبر الجوال وواتساب",
  },
  {
    id: "boshragroup",
    path: "سابقة أعمالنا/مؤسسة-بشري-جروب-للتكييفات",
    title: "مؤسسة بشري جروب للتكييفات",
    domain: "boshragroup.com",
    liveUrl: "https://boshragroup.com/",
    image: "/images/wp/modified_image-8-21b46e41.webp",
    category: "متاجر ومنصات",
    market: "مصر",
    scope: "منصة عرض وتجارة أجهزة التكييف",
    highlight: "تسهيل المقارنة وطلب التوريد والتركيب السريع",
  },
  {
    id: "shawate",
    path: "سابقة أعمالنا/شركة-شاوتي-لتأجير-السيارات",
    title: "شركة شاوتي لتأجير السيارات",
    domain: "shawatecarsrental.com",
    liveUrl: "https://shawatecarsrental.com/",
    image: "/images/wp/modified_image-9-a09b9108.webp",
    category: "خدمات ونقل",
    market: "السعودية",
    scope: "منصة تأجير سيارات وحجز فوري",
    highlight: "عرض الأسطول والأسعار وخيار حجز سريع عبر واتساب",
  },
  {
    id: "albusultan",
    path: "سابقة أعمالنا/تصميم-مواقع-انترنت-3",
    title: "مؤسسة السلطان للخدمات",
    domain: "albusultan.com",
    liveUrl: "https://albusultan.com/",
    image: "/images/wp/kayan-soltan-e53eff3d.webp",
    category: "مواقع شركات",
    market: "السعودية",
    scope: "موقع مؤسسي متكامل + سيو",
    highlight: "بنية سريعة وتجربة تواصل سهلة مع المبيعات",
  },
  {
    id: "alshammarinakl",
    path: "سابقة أعمالنا/شركة-الشمري-للنقليات-2",
    title: "شركة الشمري للنقليات",
    domain: "alshammarinakl.com",
    liveUrl: "https://alshammarinakl.com/",
    image: "/images/wp/10-fca39ee7.webp",
    category: "خدمات ونقل",
    market: "السعودية",
    scope: "موقع نقليات وشحن + سيو محلي",
    highlight: "تحسين الظهور في بحث النقل واستقبال المكالمات اليومية",
  },
  {
    id: "elmohtrfclean",
    path: "سابقة أعمالنا/شركة-المحترف-للتنظيف-والتعقيم-2",
    title: "شركة المحترف للتنظيف والتعقيم",
    domain: "elmohtrfclean.com",
    liveUrl: "https://elmohtrfclean.com/",
    image: "/images/wp/9-6d8220ae.webp",
    category: "خدمات ونقل",
    market: "السعودية",
    scope: "منصة خدمات عالية التحويل + سيو محلي",
    highlight: "صفحات خدمة مخصصة ترفع معدل الاتصال الفوري",
  },
  {
    id: "elmuhtaref",
    path: "سابقة أعمالنا/شركة-المحترف-للعوازل-2",
    title: "شركة المحترف للعوازل",
    domain: "elmuhtaref.com",
    liveUrl: "https://elmuhtaref.com/",
    image: "/images/wp/4-376ef77f.webp",
    category: "مقاولات وعقارات",
    market: "السعودية",
    scope: "موقع متخصص في خدمات العزل + سيو",
    highlight: "تصدر كلمات بحث العوازل وكشف التسربات",
  },
  {
    id: "almasryaa",
    path: "سابقة أعمالنا/شركة-المصرية-لنقل-الاثاث-2",
    title: "الشركة المصرية لنقل الأثاث",
    domain: "almasryaa.shop",
    liveUrl: "https://almasryaa.shop/",
    image: "/images/wp/15-eda93b44.webp",
    category: "خدمات ونقل",
    market: "مصر",
    scope: "موقع خدمات نقل + تصدر بحث محلي",
    highlight: "مصدر مستمر للمكالمات وطلبات النقل اليومية",
  },
  {
    id: "elnsoor",
    path: "سابقة أعمالنا/شركة-النسور-لنقل-الأثاث-وشراء-الأثاث",
    title: "شركة النسور لنقل الأثاث",
    domain: "elnsoor.com",
    liveUrl: "https://elnsoor.com/",
    image: "/images/wp/14-7183bbba.webp",
    category: "خدمات ونقل",
    market: "مصر",
    scope: "صفحات هبوط خدمية + سيو",
    highlight: "أداء ممتاز على الهاتف ووضوح أرقام الاتصال",
  },
  {
    id: "negmelkhalig",
    path: "سابقة أعمالنا/شركة-نجمة-الخليج-لنقل-العفش-والاثاث-2",
    title: "شركة نجمة الخليج لنقل العفش",
    domain: "negmelkhalig.com",
    liveUrl: "https://negmelkhalig.com/",
    image: "/images/wp/7-217afc5d.webp",
    category: "خدمات ونقل",
    market: "السعودية",
    scope: "موقع نقل عفش احترافي + سيو",
    highlight: "مكالمات وطلبات واتساب يومية من عملاء المملكة",
  },
  {
    id: "keyspecialist",
    path: "سابقة أعمالنا/المتخصصون-للمفاتيح",
    title: "المتخصصون للمفاتيح والأقفال الذكية",
    domain: "keyspecialist.shop",
    liveUrl: "https://keyspecialist.shop/",
    image: "/images/wp/capture-12-b7405640.webp",
    category: "متاجر ومنصات",
    market: "السعودية",
    scope: "متجر متخصص وخدمات فورية",
    highlight: "طلب سريع عبر الهاتف وواتساب لعرض المنتجات والخدمات",
  },
  // === Latest Client Batch (Dec 2026 — all submitted URLs included verbatim) ===
  {
    id: "saqryam",
    path: "سابقة-الاعمال",
    title: "مؤسسة صقر يام لنقل الأثاث",
    domain: "saqryam.com",
    liveUrl: "https://saqryam.com/",
    image: "/images/projects/saqryam.webp",
    category: "خدمات ونقل",
    market: "السعودية",
    scope: "موقع فك وتغليف ونقل وتركيب الأثاث + تهيئة SEO",
    highlight: "تصميم هبوط مخصص يعرض خطوات الحماية والتواصل الفوري",
  },
  {
    id: "eleenscreativity",
    path: "سابقة-الاعمال",
    title: "مؤسسة إبداع ألين للديكور",
    domain: "eleenscreativity.com",
    liveUrl: "https://eleenscreativity.com/",
    image: "/images/projects/eleenscreativity.webp",
    category: "مقاولات وعقارات",
    market: "السعودية",
    scope: "موقع تصميم داخلي وتشطيبات وتجديد مساحات",
    highlight: "هوية فاخرة تبرز جودة التنفيذ وخدمات المناطق بالمملكة",
  },
  {
    id: "ahmedal-atwi",
    path: "سابقة-الاعمال",
    title: "مطاحن أحمد العطوي للنقل والتخزين",
    domain: "ahmedal-atwi.com",
    liveUrl: "https://ahmedal-atwi.com/",
    image: "/images/projects/ahmedal-atwi.webp",
    category: "خدمات ونقل",
    market: "السعودية",
    scope: "موقع لوجستي لنقل المواد الغذائية والتخزين",
    highlight: "عرض منظم لتسع خدمات تشغيلية وحلول سلاسل الإمداد",
  },
  {
    id: "yanbounakl",
    path: "سابقة-الاعمال",
    title: "مؤسسة ينبوع لنقل العفش",
    domain: "yanbounakl.com",
    liveUrl: "https://yanbounakl.com/",
    image: "/images/projects/yanbounakl.webp",
    category: "خدمات ونقل",
    market: "السعودية",
    scope: "موقع نقل وتخزين أثاث داخل وخارج تبوك",
    highlight: "وضوح الخدمات وأزرار اتصال وواتساب مباشرة",
  },
  {
    id: "elalamisa",
    path: "سابقة-الاعمال",
    title: "العالمي لتنظيم المعارض والمؤتمرات",
    domain: "elalamisa.com",
    liveUrl: "https://elalamisa.com/",
    image: "/images/projects/elalamisa.webp",
    category: "مواقع شركات",
    market: "السعودية",
    scope: "موقع تنظيم فعاليات وخيام أوروبية وتجهيز حفلات",
    highlight: "واجهة عصرية تخدم عملاء الرياض والفعاليات الكبرى",
  },
  {
    id: "nnicert",
    path: "سابقة-الاعمال",
    title: "المركز الوطني لإصدار شهادات الجودة — NNIC",
    domain: "nnicert.org",
    liveUrl: "https://nnicert.org/",
    image: "/images/projects/nnicert.webp",
    category: "مواقع شركات",
    market: "مصر",
    scope: "موقع مؤسسي لجهات الاعتماد وشهادات الأيزو",
    highlight: "هيكلة رسمية واضحة لسياسات الحياد وخدمات الإصدار",
  },
  {
    id: "idc-training",
    path: "سابقة-الاعمال",
    title: "مركز التطوير المتكامل للاستشارات والتدريب — IDC",
    domain: "lavenderblush-termite-942467.hostingersite.com",
    liveUrl: "https://lavenderblush-termite-942467.hostingersite.com/",
    image: "/images/projects/idc-training.webp",
    category: "تعليم وأكاديميات",
    market: "مصر",
    scope: "منصة دورات تدريبية وبرامج إدارة أعمال",
    highlight: "استعراض منظم للبرامج التدريبية والمحاضرين والعروض",
  },
  {
    id: "arab-factory",
    path: "سابقة-الاعمال",
    title: "المصنع العربي للتجهيزات الصناعية والفندقية",
    domain: "palegoldenrod-gull-698498.hostingersite.com",
    liveUrl: "https://palegoldenrod-gull-698498.hostingersite.com/",
    image: "/images/projects/arab-factory.webp",
    category: "متاجر ومنصات",
    market: "السعودية",
    scope: "كتالوج خطوط الخدمة وثلاجات العرض والستانلس ستيل",
    highlight: "تصنيف هندسي واضح للمنتجات الصناعية والجهات الحكومية",
  },
  {
    id: "alittihad-cleaning",
    path: "سابقة-الاعمال",
    title: "شركة الاتحاد للتنظيف والتعقيم",
    domain: "alittihad-cleaning.com",
    liveUrl: "https://alittihad-cleaning.com/",
    image: "/images/projects/alittihad-cleaning.webp",
    category: "خدمات ونقل",
    market: "السعودية",
    scope: "موقع خدمات تنظيف وتعقيم الفلل والخزانات",
    highlight: "سهولة الحجز والتواصل المباشر مع فرق التنفيذ بالمملكة",
  },
  {
    id: "oryx-construction",
    path: "سابقة-الاعمال",
    title: "شركة أوريكس للإنشاءات — ORYX Construction",
    domain: "moccasin-donkey-874207.hostingersite.com",
    liveUrl: "https://moccasin-donkey-874207.hostingersite.com/",
    image: "/images/projects/oryx-construction.webp",
    category: "مقاولات وعقارات",
    market: "مصر",
    scope: "موقع شركة إنشاءات ومقاولات بالقاهرة",
    highlight: "واجهة مؤسسية تعرض خبرة تمتد لعقدين ومشاريع الشركة",
  },
  {
    id: "meshalalbalawi",
    path: "سابقة-الاعمال",
    title: "مؤسسة مشعل البلوي لنقل الأثاث",
    domain: "meshalalbalawi.com",
    liveUrl: "https://meshalalbalawi.com/",
    image: "/images/projects/meshalalbalawi.webp",
    category: "خدمات ونقل",
    market: "السعودية",
    scope: "موقع نقل عفش وتغليف وتخزين بين مناطق المملكة",
    highlight: "رسالة واضحة وعرض سعر مباشر لتعزيز معدل الاتصال",
  },
  {
    id: "ethathexpress",
    path: "سابقة-الاعمال",
    title: "أثاث إكسبرس — Athath Express",
    domain: "ethathexpress.com",
    liveUrl: "https://ethathexpress.com/",
    image: "/images/projects/ethathexpress.webp",
    category: "خدمات ونقل",
    market: "السعودية",
    scope: "منصة شراء وبيع ونقل الأثاث في الرياض",
    highlight: "مسار متكامل وسريع لخدمات الأثاث المنزلي والمكتبي",
  },
  {
    id: "khuloodalbalawi",
    path: "سابقة-الاعمال",
    title: "مؤسسة خلود البلوي لنقل العفش",
    domain: "khuloodalbalawi.com",
    liveUrl: "https://khuloodalbalawi.com/",
    image: "/images/projects/khuloodalbalawi.webp",
    category: "خدمات ونقل",
    market: "السعودية",
    scope: "موقع خدمات فك وتغليف ونقل الأثاث بالمدينة والمملكة",
    highlight: "عرض مبسط لأربع خطوات خدمة وطلب معاينة مجانية",
  },
  {
    id: "elmuhtarf",
    path: "سابقة-الاعمال",
    title: "المحترف للعوازل — الموقع الحديث",
    domain: "elmuhtarf.com",
    liveUrl: "https://elmuhtarf.com/",
    image: "/images/projects/elmuhtarf.webp",
    category: "مقاولات وعقارات",
    market: "السعودية",
    scope: "موقع متخصص في خدمات العزل المائي والحراري",
    highlight: "تجربة تصفح سريعة واتصال مباشر لخدمات العوازل",
  },
  // === Remaining Live Projects from Original WP Portfolio Archive ===
  {
    id: "alalamalfared",
    path: "سابقة أعمالنا/شركةالعالم-الفريد",
    title: "العالم الفريد للمقاولات والألمنيوم والزجاج",
    domain: "alalamalfared.com",
    liveUrl: "https://alalamalfared.com/",
    image: "/images/wp/capture-9-f7d6790a.webp",
    category: "مقاولات وعقارات",
    market: "السعودية",
    scope: "موقع مقاولات وأعمال ألمنيوم وزجاج + سيو",
    highlight: "عرض منظم للمشاريع والخدمات لرفع طلبات التعاقد",
  },
  {
    id: "tarmemmnazel",
    path: "سابقة أعمالنا/شركة-المقاولات-العامة-بالرياض",
    title: "مؤسسة العصيمي للمقاولات العامة",
    domain: "tarmemmnazel-sa.com",
    liveUrl: "https://tarmemmnazel-sa.com/",
    image: "/images/wp/capture-4-b7ac58c8.webp",
    category: "مقاولات وعقارات",
    market: "السعودية",
    scope: "موقع مقاولات وترميم بالرياض + سيو محلي",
    highlight: "صفحات خدمات واضحة وأزرار تواصل مباشرة",
  },
  {
    id: "honesty-home",
    path: "سابقة أعمالنا/تصميم-مواقع-انترنت-4",
    title: "هونيستي هوم للخدمات المنزلية",
    domain: "honesty-home.com",
    liveUrl: "https://honesty-home.com/",
    image: "/images/wp/modified_image-e640fa29.webp",
    category: "خدمات ونقل",
    market: "مصر",
    scope: "موقع مكتب خدمات منزلية وحجز استفسارات",
    highlight: "سهولة التصفح عبر الهاتف ووضوح طرق التواصل",
  },
  {
    id: "karama-furniture",
    path: "سابقة أعمالنا/شركة-الكرامة-لشراء-الاثاث-المستعمل",
    title: "شركة الكرامة لشراء الأثاث المستعمل",
    domain: "karama-furniture.com",
    liveUrl: "https://karama-furniture.com/",
    image: "/images/wp/modified_image-2-1-7ca15cc8.webp",
    category: "خدمات ونقل",
    market: "السعودية",
    scope: "موقع خدمات شراء ونقل أثاث + سيو محلي",
    highlight: "وصول مباشر لطلبات الاتصال وواتساب داخل المملكة",
  },
];

const CATEGORIES = [
  "الكل",
  "فنادق وسياحة",
  "متاجر ومنصات",
  "مقاولات وعقارات",
  "تعليم وأكاديميات",
  "مواقع شركات",
  "خدمات ونقل",
] as const;

const MARKETS = ["الكل", "مصر", "السعودية", "دولي"] as const;

// IDs showcased inside the top Hero rotating browser so Spotlight & initial grid show FRESH projects first
const HERO_PROJECT_IDS = new Set([
  "snoodhotels",
  "almays",
  "elmishkah",
  "audiomisr",
  "london-academy",
]);

export default function PortfolioGalleryV2() {
  const featuredList = useMemo(
    () => SHOWCASE_PROJECTS.filter((p) => p.featured),
    []
  );
  const [spotIdx, setSpotIdx] = useState(0);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("الكل");
  const [market, setMarket] = useState<(typeof MARKETS)[number]>("الكل");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "index">("grid");
  const [visibleCount, setVisibleCount] = useState(12);
  const [hoverIndexProj, setHoverIndexProj] = useState<CuratedProject | null>(
    () =>
      SHOWCASE_PROJECTS.find((p) => !HERO_PROJECT_IDS.has(p.id) && !p.featured) ||
      SHOWCASE_PROJECTS[0]
  );
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [lightboxMode, setLightboxMode] = useState<"desktop" | "scroll">("desktop");

  const spotlight = featuredList[spotIdx] || SHOWCASE_PROJECTS[0];

  const categoryCounts = useMemo(() => {
    const scoped =
      market === "الكل"
        ? SHOWCASE_PROJECTS
        : SHOWCASE_PROJECTS.filter((p) => p.market === market);
    const map: Record<string, number> = { الكل: scoped.length };
    for (const p of scoped) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, [market]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = SHOWCASE_PROJECTS.filter((p) => {
      if (category !== "الكل" && p.category !== category) return false;
      if (market !== "الكل" && p.market !== market) return false;
      if (q) {
        return (
          p.title.toLowerCase().includes(q) ||
          p.domain.toLowerCase().includes(q) ||
          p.scope.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
    // In default unfiltered view, surface fresh projects BEFORE Hero/Spotlight repeats so all 23 visible projects feel distinct
    if (category === "الكل" && market === "الكل" && !q) {
      const fresh = list.filter((p) => !HERO_PROJECT_IDS.has(p.id) && !p.featured);
      const showcased = list.filter((p) => HERO_PROJECT_IDS.has(p.id) || p.featured);
      return [...fresh, ...showcased];
    }
    return list;
  }, [category, market, query]);

  const displayed = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > visibleCount;
  const activeLightbox = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  const lightboxDialogRef = useRef<HTMLDivElement | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  // Keyboard navigation, focus trap & body scroll lock in lightbox
  useEffect(() => {
    if (lightboxIdx === null) {
      if (lastFocusedRef.current) {
        lastFocusedRef.current.focus();
        lastFocusedRef.current = null;
      }
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => lightboxCloseRef.current?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIdx(null);
        return;
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % filtered.length));
        return;
      }
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + filtered.length) % filtered.length
        );
        return;
      }
      if (e.key === "Tab" && lightboxDialogRef.current) {
        const focusables = lightboxDialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, filtered.length]);

  const openLightboxByProject = (proj: CuratedProject) => {
    const i = filtered.findIndex((x) => x.id === proj.id);
    if (i >= 0) {
      lastFocusedRef.current = document.activeElement as HTMLElement | null;
      setLightboxIdx(i);
      setLightboxMode("desktop");
    }
  };

  return (
    <section
      id="portfolio"
      className="py-20 sm:py-28 bg-[#070708] bg-fine-noise text-white relative overflow-hidden"
    >
      <div className="absolute top-20 right-0 w-[560px] h-[560px] rounded-full bg-[#e11d35]/12 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-[440px] h-[440px] rounded-full bg-[#e11d35]/8 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* 1. Executive Header + Proof Metrics */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold text-[#ff5c72] flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4" />
              معرض الأعمال الحقيقي — بالصور والروابط المباشرة
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-black leading-[1.12]">
              أعمال تتحدث عن نفسها في <span className="text-[#e11d35]">مصر والسعودية وأوروبا</span>
            </h2>
            <p className="text-zinc-400 mt-4 text-base sm:text-lg leading-relaxed">
              تصفّح مشاريعنا الفعلية بصورها الحقيقية وروابطها المباشرة، وابحث حسب مجالك أو السوق
              المستهدف وشاهد كل مشروع على الكمبيوتر والجوال.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 shrink-0">
            {[
              { v: `${KAYAN_PROJECT_COUNT}`, l: "مشروعاً في أرشيف سابقة الأعمال" },
              { v: `${CATEGORIES.length - 1}`, l: "قطاعات مختلفة" },
              { v: "3 أسواق", l: "مصر • السعودية • دولي" },
              { v: "مباشر", l: "روابط مواقع حقيقية" },
            ].map((st) => (
              <div
                key={st.l}
                className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-center"
              >
                <div className="text-lg font-black text-white font-mono" dir="ltr">
                  {st.v}
                </div>
                <p className="text-[10px] text-zinc-400 mt-0.5 whitespace-nowrap">{st.l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Heroic Full-Width Desktop Browser Spotlight Stage + Thumbnail Rail */}
        <div className="mt-10 mb-14 rounded-3xl bg-gradient-to-br from-[#14141a] via-[#0e0e13] to-[#0a0a0d] border border-white/12 p-5 sm:p-8 lg:p-10 shadow-[0_35px_95px_-25px_rgba(0,0,0,0.9)] relative overflow-hidden">
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#e11d35]/15 blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
            {/* Crisp Full-Frame Desktop Browser Showcase (Zero cropped phone sliver) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl p-1.5 bg-gradient-to-br from-white/20 via-white/5 to-[#e11d35]/25 shadow-[0_28px_75px_-20px_rgba(0,0,0,0.95)]">
                <div className="rounded-[14px] overflow-hidden bg-[#121218] border border-white/10">
                  {/* Premium Browser Chrome */}
                  <div className="h-10 px-4 bg-[#181820] border-b border-white/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#e11d35]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    </div>
                    <div
                      dir="ltr"
                      className="flex-1 max-w-[300px] px-3 py-1 rounded-lg bg-black/60 border border-white/10 text-[11px] font-mono text-zinc-300 flex items-center justify-center gap-1.5 truncate"
                    >
                      <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span className="truncate">{spotlight.domain}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#e11d35]/15 text-[#ff8a98] text-[9px] font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#e11d35]" />
                        مباشر
                      </span>
                      <a
                        href={spotlight.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-400 hover:text-white transition-colors"
                        aria-label="زيارة الموقع الحي"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Crisp Full Screenshot (zero cropping on wide screenshots) */}
                  <div
                    onClick={() => openLightboxByProject(spotlight)}
                    className="aspect-[2.05/1] bg-[#0b0b0f] overflow-hidden cursor-pointer relative group"
                  >
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={spotlight.id}
                        src={spotlight.image}
                        srcSet={getSrcSet(spotlight.image)}
                        sizes="(max-width: 1024px) 100vw, 680px"
                        width={getImgDims(spotlight.image).width}
                        height={getImgDims(spotlight.image).height}
                        alt={spotlight.title}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="w-full h-full object-contain bg-[#0b0b0f]"
                      />
                    </AnimatePresence>
                    <span className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur border border-white/15 text-[11px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5">
                      <Maximize2 className="w-3.5 h-3.5 text-[#e11d35]" />
                      معاينة بالحجم الكامل
                    </span>
                  </div>

                  {/* Sleek Technical Spec Telemetry Strip */}
                  <div className="px-4 py-2.5 bg-[#0e0e13] border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px]">
                    <div className="flex items-center gap-4 text-zinc-300 font-semibold">
                      <span className="inline-flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-[#e11d35]" />
                        سرعة تحميل عالية
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#e11d35]" />
                        SSL وحماية كاملة
                      </span>
                      <span className="hidden sm:inline-flex items-center gap-1.5">
                        <Smartphone className="w-3.5 h-3.5 text-[#e11d35]" />
                        متجاوب
                      </span>
                    </div>
                    <span className="text-[10px] font-bold text-zinc-400">
                      مهيأ للسيو وسريع
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean Clickable Visual Thumbnail Rail (All 6 Flagships) */}
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {featuredList.map((f, i) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSpotIdx(i)}
                    className={`rounded-xl overflow-hidden border transition-all cursor-pointer group ${
                      i === spotIdx
                        ? "border-[#e11d35] ring-2 ring-[#e11d35]/35 scale-[1.02]"
                        : "border-white/10 opacity-60 hover:opacity-100 hover:border-white/30"
                    }`}
                    title={f.title}
                  >
                    <div className="aspect-[16/10] bg-black overflow-hidden">
                      <img
                        src={f.image}
                        srcSet={getSrcSet(f.image)}
                        sizes="180px"
                        width={getImgDims(f.image).width}
                        height={getImgDims(f.image).height}
                        alt={f.title}
                        loading="lazy"
                        className="w-full h-full object-contain bg-[#0b0b0f]"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Spotlight Story & Controls */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#e11d35] text-white text-[11px] font-extrabold">
                    مشروع بارز
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-semibold text-zinc-200 inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#e11d35]" />
                    {spotlight.market}
                  </span>
                </div>
                <span className="font-mono text-xs text-zinc-500">
                  {String(spotIdx + 1).padStart(2, "0")} /{" "}
                  {String(featuredList.length).padStart(2, "0")}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={spotlight.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <p className="text-xs font-bold text-[#ff6b7d]">{spotlight.category}</p>
                  <h3 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                    {spotlight.title}
                  </h3>
                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                    {spotlight.highlight}
                  </p>
                  <div className="space-y-2 pt-1 text-xs sm:text-sm text-zinc-300">
                    <p className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#e11d35] shrink-0" />
                      {spotlight.scope}
                    </p>
                    <p className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-[#e11d35] shrink-0" />
                      <span dir="ltr" className="font-mono text-zinc-400">
                        {spotlight.domain}
                      </span>
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href={spotlight.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[140px] py-3 px-4 rounded-xl bg-white hover:bg-zinc-200 text-[#070708] font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  زيارة الموقع الحي
                </a>
                <a
                  href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                    `مرحباً كيان ميديا، أعجبني مشروع "${spotlight.title}" وأريد تنفيذ مشروع مشابه بمستوى عالٍ.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[150px] py-3 px-4 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  اطلب مشروعاً مشابهاً
                </a>
              </div>

              {/* Prev / Next + mini numbered selector */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="flex items-center gap-0.5">
                  {featuredList.map((f, i) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSpotIdx(i)}
                      className="p-2 flex items-center justify-center cursor-pointer"
                      aria-label={f.title}
                    >
                      <span
                        className={`h-2 rounded-full transition-all block ${
                          i === spotIdx
                            ? "w-8 bg-[#e11d35]"
                            : "w-2 bg-white/25 hover:bg-white/50"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSpotIdx((i) => (i - 1 + featuredList.length) % featuredList.length)
                    }
                    className="w-9 h-9 rounded-lg border border-white/15 hover:bg-white hover:text-[#070708] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="المشروع السابق"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpotIdx((i) => (i + 1) % featuredList.length)}
                    className="w-9 h-9 rounded-lg border border-white/15 hover:bg-[#e11d35] hover:border-[#e11d35] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="المشروع التالي"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Smart Discovery Bar: Search + Category Counts + Market + View Mode */}
        <div className="rounded-2xl bg-[#111116] border border-white/10 p-4 sm:p-5 mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-zinc-500 absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisibleCount(12);
                }}
                placeholder="ابحث باسم الشركة، المجال، أو الدومين..."
                className="w-full pr-10 pl-4 py-2.5 rounded-xl bg-black/50 border border-white/10 focus:border-[#e11d35] focus:outline-none text-sm text-white placeholder:text-zinc-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 justify-between lg:justify-end">
              {/* Market filter */}
              <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10">
                {MARKETS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setMarket(m);
                      setVisibleCount(12);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      market === m
                        ? "bg-white text-[#070708]"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>

              {/* View Mode Switcher */}
              <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-[#e11d35] text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  معرض
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("index")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                    viewMode === "index"
                      ? "bg-[#e11d35] text-white"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  فهرس
                </button>
              </div>
            </div>
          </div>

          {/* Category pills with live counts */}
          <div className="flex flex-wrap gap-2 pt-3 border-t border-white/8">
            {CATEGORIES.map((cat) => {
              const isActive = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setVisibleCount(12);
                  }}
                  className={`relative px-3.5 py-2 rounded-full text-xs font-bold inline-flex items-center gap-2 transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#e11d35] text-white shadow-lg shadow-[#e11d35]/25"
                      : "bg-white/[0.04] border border-white/10 text-zinc-300 hover:text-white hover:border-white/25"
                  }`}
                >
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Result counter */}
        <div className="flex items-center justify-between text-xs text-zinc-400 mb-6">
          <span>
            عرض <strong className="text-white">{displayed.length}</strong> مشروعاً حقيقياً من
            المشاريع المختارة بالصور
          </span>
          {(query || category !== "الكل" || market !== "الكل") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("الكل");
                setMarket("الكل");
              }}
              className="text-[#ff6b7d] hover:underline font-bold cursor-pointer"
            >
              إعادة ضبط الفلاتر
            </button>
          )}
        </div>

        {/* 4A. GALLERY VIEW (Asymmetric Magazine Browser Cards) */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayed.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: (idx % 6) * 0.04 }}
                className="group bg-[#111116] border border-white/10 hover:border-[#e11d35]/70 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col hover:-translate-y-1 hover:shadow-[0_24px_60px_-20px_rgba(225,29,53,0.22)]"
              >
                {/* Refined Mini Browser Chrome Bar */}
                <div className="h-8.5 px-3 bg-[#17171f] border-b border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2 h-2 rounded-full bg-[#e11d35]" />
                    <span className="w-2 h-2 rounded-full bg-zinc-600" />
                    <span className="w-2 h-2 rounded-full bg-zinc-700" />
                  </div>
                  <span
                    dir="ltr"
                    className="text-[10px] font-mono text-zinc-300 bg-black/40 border border-white/8 px-2 py-0.5 rounded flex items-center gap-1 truncate max-w-[180px]"
                  >
                    <Lock className="w-2.5 h-2.5 text-emerald-400 shrink-0" />
                    <span className="truncate">{item.domain}</span>
                  </span>
                  <span className="text-[10px] font-bold text-zinc-300 shrink-0">{item.market}</span>
                </div>

                {/* Real Screenshot — crisp contain fit prevents edge clipping on any ratio */}
                <div
                  onClick={() => openLightboxByProject(item)}
                  className="relative aspect-[16/9] bg-[#0b0b0f] overflow-hidden cursor-pointer"
                >
                  <img
                    src={item.image}
                    srcSet={getSrcSet(item.image)}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    width={getImgDims(item.image).width}
                    height={getImgDims(item.image).height}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-contain bg-[#0b0b0f] transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
                  <div className="absolute bottom-2.5 right-3 px-2.5 py-0.5 rounded-full bg-black/80 backdrop-blur border border-white/15 text-[10px] font-bold text-[#ff8a98]">
                    {item.category}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openLightboxByProject(item);
                    }}
                    aria-label="تكبير المعاينة"
                    className="absolute bottom-3 left-3 w-8 h-8 rounded-lg bg-black/80 hover:bg-[#e11d35] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Body */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug group-hover:text-[#ff6b7d] transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1.5 line-clamp-2 leading-relaxed">
                      {item.highlight}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-white/8 flex items-center justify-between gap-2 text-xs font-bold">
                    <Link
                      href={`/${item.path}/`}
                      className="text-white hover:text-[#e11d35] inline-flex items-center gap-1 transition-colors"
                    >
                      التفاصيل
                      <ArrowLeft className="w-3.5 h-3.5 text-[#e11d35]" />
                    </Link>
                    <div className="flex items-center gap-3">
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-400 hover:text-white inline-flex items-center gap-1 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        زيارة
                      </a>
                      <a
                        href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                          `مرحباً كيان ميديا، أريد تنفيذ مشروع مشابه لـ: ${item.title}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-200 hover:text-[#ff6b7d] transition-colors"
                      >
                        أريد مشابهاً
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          /* 4B. EXECUTIVE INDEX TABLE VIEW (with Sticky Live Screenshot Preview!) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
              {displayed.map((item, idx) => {
                const isHover = hoverIndexProj?.id === item.id;
                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => setHoverIndexProj(item)}
                    onClick={() => openLightboxByProject(item)}
                    className={`py-4 px-3 flex items-center justify-between gap-4 cursor-pointer transition-all rounded-lg ${
                      isHover ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`font-mono text-xs font-bold shrink-0 ${
                          isHover ? "text-[#e11d35]" : "text-zinc-500"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <p className="font-extrabold text-sm sm:text-base text-white truncate">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-zinc-400 font-mono truncate" dir="ltr">
                          {item.domain}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline-block text-[11px] px-2.5 py-1 rounded-full bg-white/[0.05] text-zinc-300">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-bold text-[#ff6b7d]">
                        {item.market}
                      </span>
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`زيارة موقع ${item.title}`}
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 rounded-lg bg-white/5 hover:bg-[#e11d35] text-white transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-32">
              {hoverIndexProj && (
                <div className="rounded-2xl bg-[#111116] border border-white/15 overflow-hidden shadow-2xl">
                  <div className="aspect-[16/10] bg-black overflow-hidden border-b border-white/10">
                    <img
                      src={hoverIndexProj.image}
                      srcSet={getSrcSet(hoverIndexProj.image)}
                      sizes="480px"
                      width={getImgDims(hoverIndexProj.image).width}
                      height={getImgDims(hoverIndexProj.image).height}
                      alt={hoverIndexProj.title}
                      className="w-full h-full object-contain bg-[#0b0b0f]"
                    />
                  </div>
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#ff6b7d] font-bold">{hoverIndexProj.category}</span>
                      <span className="text-zinc-400">{hoverIndexProj.market}</span>
                    </div>
                    <h4 className="text-lg font-black text-white">{hoverIndexProj.title}</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {hoverIndexProj.highlight}
                    </p>
                    <div className="flex gap-2 pt-2">
                      <a
                        href={hoverIndexProj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 rounded-xl bg-white text-[#070708] text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        فتح الموقع
                      </a>
                      <button
                        type="button"
                        onClick={() => openLightboxByProject(hoverIndexProj)}
                        className="flex-1 py-2.5 rounded-xl bg-[#e11d35] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        معاينة كاملة
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Load More / Archive Button */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          {hasMore && (
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 15)}
              className="px-8 py-4 rounded-xl bg-white hover:bg-zinc-200 text-[#070708] font-extrabold text-sm inline-flex items-center gap-2 transition-all cursor-pointer"
            >
              عرض المزيد من المشاريع ({filtered.length - visibleCount} متبقية)
              <ChevronDown className="w-4 h-4" />
            </button>
          )}
          <Link
            href="/سابقة-الاعمال/"
            className="px-7 py-4 rounded-xl border border-white/20 hover:border-[#e11d35] hover:bg-[#e11d35]/10 text-white font-bold text-sm inline-flex items-center gap-2 transition-all"
          >
            فتح أرشيف سابقة الأعمال الكامل ({KAYAN_PROJECT_COUNT} رابطاً)
            <ArrowLeft className="w-4 h-4 text-[#e11d35]" />
          </Link>
        </div>

        {/* Bottom Conversion Banner */}
        <div className="mt-14 rounded-2xl bg-gradient-to-l from-[#e11d35] via-[#be1227] to-[#8a0d1c] p-6 sm:p-9 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-2xl">
          <div>
            <p className="text-xs font-bold text-white/80 mb-1">جاهز تنضم لقائمة شركاء النجاح؟</p>
            <h3 className="text-2xl sm:text-3xl font-black text-white leading-snug">
              شاهدت جودة أعمالنا؟ لنبنِ مشروعك ليتفوق على منافسيك
            </h3>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                "مرحباً كيان ميديا، شاهدت سابقة أعمالكم وأرغب في عرض سعر لمشروعي."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-white text-[#070708] hover:bg-zinc-100 font-extrabold text-sm inline-flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              اطلب مشروعك عبر واتساب
            </a>
            <a
              href="#quote-builder"
              className="px-6 py-3.5 rounded-xl bg-black/30 hover:bg-black/50 border border-white/30 text-white font-bold text-sm inline-flex items-center gap-2 transition-colors"
            >
              جهّز عرض سعرك الآن
              <ArrowLeft className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* 5. Cinema-Grade Interactive Lightbox */}
      <AnimatePresence>
        {activeLightbox && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[80] bg-black/92 backdrop-blur-md p-3 sm:p-6 flex items-center justify-center"
          >
            <motion.div
              ref={lightboxDialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={activeLightbox.title}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl bg-[#0e0e13] border border-white/15 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
            >
              {/* Top bar */}
              <div className="px-4 sm:px-6 py-3.5 bg-[#15151b] border-b border-white/10 flex items-center justify-between gap-4 shrink-0">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#e11d35] text-white">
                      {activeLightbox.market}
                    </span>
                    <p className="text-white font-extrabold text-sm sm:text-base truncate">
                      {activeLightbox.title}
                    </p>
                  </div>
                  <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                    {activeLightbox.scope}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="hidden sm:flex items-center gap-1 bg-black/50 p-1 rounded-lg border border-white/10">
                    <button
                      type="button"
                      onClick={() => setLightboxMode("desktop")}
                      className={`px-2.5 py-1 rounded text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                        lightboxMode === "desktop" ? "bg-[#e11d35] text-white" : "text-zinc-400"
                      }`}
                    >
                      <Monitor className="w-3 h-3" />
                      ملاءمة
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxMode("scroll")}
                      className={`px-2.5 py-1 rounded text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                        lightboxMode === "scroll" ? "bg-[#e11d35] text-white" : "text-zinc-400"
                      }`}
                    >
                      <Smartphone className="w-3 h-3" />
                      عرض كامل
                    </button>
                  </div>
                  <button
                    ref={lightboxCloseRef}
                    type="button"
                    aria-label="إغلاق المعاينة"
                    onClick={() => setLightboxIdx(null)}
                    className="p-2 rounded-lg bg-white/10 hover:bg-[#e11d35] text-white cursor-pointer transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Screenshot viewer */}
              <div className="flex-1 overflow-y-auto bg-black flex items-center justify-center">
                <img
                  src={activeLightbox.image}
                  width={getImgDims(activeLightbox.image).width}
                  height={getImgDims(activeLightbox.image).height}
                  alt={activeLightbox.title}
                  className={
                    lightboxMode === "desktop"
                      ? "max-h-[65vh] w-auto object-contain mx-auto"
                      : "w-full h-auto object-contain"
                  }
                />
              </div>

              {/* Footer actions + Prev/Next */}
              <div className="px-4 sm:px-6 py-3.5 bg-[#15151b] border-t border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + filtered.length) % filtered.length)
                    }
                    className="px-3.5 py-2 rounded-lg border border-white/15 hover:bg-white hover:text-[#070708] text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                    السابق
                  </button>
                  <span className="text-xs font-mono text-zinc-400 px-1">
                    {lightboxIdx + 1} / {filtered.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % filtered.length)}
                    className="px-3.5 py-2 rounded-lg border border-white/15 hover:bg-[#e11d35] hover:border-[#e11d35] text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    التالي
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={activeLightbox.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-white text-[#070708] font-extrabold text-xs inline-flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    الموقع الحي
                  </a>
                  <Link
                    href={`/${activeLightbox.path}/`}
                    className="px-4 py-2 rounded-lg border border-white/20 text-white font-bold text-xs"
                  >
                    صفحة المشروع
                  </Link>
                  <a
                    href={`https://wa.me/${KAYAN_BRAND.whatsapp}?text=${encodeURIComponent(
                      `مرحباً كيان ميديا، أريد تنفيذ مشروع مشابه لـ: ${activeLightbox.title}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-[#e11d35] hover:bg-[#be1227] text-white font-bold text-xs inline-flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    أريد مشابهاً الآن
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
