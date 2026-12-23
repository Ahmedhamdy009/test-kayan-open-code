import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Building2,
  CheckCircle2,
  Gauge,
  Globe,
  LayoutTemplate,
  LifeBuoy,
  MessageCircle,
  Phone,
  Search,
  Server,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Wrench,
  XCircle,
} from "lucide-react";
import { KAYAN_BRAND } from "@/data/kayan-data";
import { getImgDims, getSrcSet } from "@/data/image-dims";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import ServicesFaqAccordion, { FaqEntry } from "@/components/ServicesFaqAccordion";

const WA_LINK = `https://wa.me/${KAYAN_BRAND.whatsapp}`;

const WHAT_YOU_GET = [
  {
    n: "1",
    icon: Building2,
    title: "موقع تعريفي للشركات",
    desc: "صفحات واضحة عن الشركة والخدمات والأعمال وطرق التواصل، مع نماذج طلب وزر واتساب في كل صفحة، حتى لا يضيع الزائر الذي قرر أن يسألك.",
  },
  {
    n: "2",
    icon: ShoppingBag,
    title: "متجر إلكتروني",
    desc: "عرض المنتجات وتصنيفها والسلة والدفع وربط الشحن، بتصميم يسهّل الشراء من الموبايل ويقلل ترك السلة قبل إتمام الطلب.",
  },
  {
    n: "3",
    icon: Sparkles,
    title: "موقع بتصميم خاص",
    desc: "واجهة مرسومة لنشاطك وهويتك البصرية وليست نسخة من قالب، مع لوحة تحكم تعدّل منها النصوص والصور بنفسك دون برمجة.",
  },
  {
    n: "4",
    icon: Search,
    title: "تجهيز السيو",
    desc: "عناوين ووصف وروابط داخلية وهيكل صفحات وسرعة تحميل مضبوطة، حتى تبدأ صفحاتك في الظهور في جوجل بدل أن تُبنى ثم تُصلَح بعد ذلك.",
  },
  {
    n: "5",
    icon: Smartphone,
    title: "تصميم للموبايل أولًا",
    desc: "أغلب الزوار يدخلون من هواتفهم، لذلك نصمم الشاشة الصغيرة أولًا ثم نوسّعها، ونختبر كل صفحة على الموبايل قبل التسليم.",
  },
  {
    n: "6",
    icon: LifeBuoy,
    title: "دعم بعد التسليم",
    desc: "نتابع معك بعد الإطلاق: إصلاح الأعطال والتعديلات والتحديثات والنسخ الاحتياطي حسب الاتفاق المكتوب، وليس وعدًا شفهيًا.",
  },
];

const WHY_EGYPT_PARAS = [
  "العميل في مصر يبحث عن الخدمة أو المنتج على جوجل قبل أن يسأل أحدًا. يسأل عن مقاول في مدينة نصر، أو ورشة ألمنيوم في الجيزة، أو شركة نقل أثاث، أو متجر لملابس الأطفال. وإن لم يجدك في هذه اللحظة، سيجد شركة أخرى غيرك ويشتري منها. الموقع الإلكتروني هو الوسيلة الوحيدة التي تجعلك موجودًا في هذه اللحظة 24 ساعة، بدون أن تدفع مقابل كل ظهور كما في الإعلانات الممولة.",
  "والموقع أيضًا هو ما يبني الثقة. عندما يفتح العميل صفحة شركة وتجد بها أعمالًا حقيقية وأسعارًا واضحة وأسئلة مجابة ورقم واتساب يعمل، فهو يطمئن قبل أن يتصل. أما إن دخل موقعًا قديمًا لا يعمل على الهاتف أو بطيئًا في التحميل، فسيخرج ويظن أن الشركة نفسها غير منظمة. لهذا السبب تحديدًا، التصميم ليس ذوقًا شخصيًا، بل أداة بيع.",
  "والفرق بين موقع يجلب طلبات وموقع يستهلك ميزانية يظهر بعد الشهر الثالث. الموقع الذي بُني على هيكل صحيح وكلمات مفتاحية مدروسة يبدأ في جمع زيارات من البحث المجاني، وتزيد زياراته شهرًا بعد شهر. والموقع الذي بُني على قالب جاهز بلا خطة صفحات يبقى مكانه في جوجل كما هو، ولا يجد أحد سببًا للدخول إليه.",
];

const SITE_TYPES = [
  {
    icon: Building2,
    title: "موقع شركة تعريفي",
    desc: "للشركات التي تريد عرض خدماتها وأعمالها وكسب ثقة العميل قبل الاتصال: من نحن، الخدمات، الأعمال، المقالات، وطلب عرض سعر.",
  },
  {
    icon: ShoppingBag,
    title: "متجر إلكتروني",
    desc: "لمن يبيع منتجات أونلاين: كتالوج منتجات، سلة، دفع، إدارة مخزون وطلبات، وصفحات منتجات مكتوبة للبحث في جوجل. تعرف على خدمة",
    link: { href: "/المتاجر-الالكترونيه/", label: "تصميم المتاجر الإلكترونية" },
  },
  {
    icon: Wrench,
    title: "موقع خدمات",
    desc: "لشركات النقل والتنظيف والصيانة والمقاولات وغيرها: صفحة لكل خدمة، ومناطق الخدمة، وأزرار اتصال وواتساب ظاهرة.",
  },
  {
    icon: LayoutTemplate,
    title: "موقع بتطبيق ويب",
    desc: "عندما يحتاج النشاط حجزًا أو لوحة عميل أو حسابات أو ربطًا مع نظام داخلي، ويُبنى حسب متطلباتك. راجع",
    link: { href: "/برمجة-التطبيقات/", label: "برمجة التطبيقات" },
  },
];

const PROJECTS = [
  {
    title: "العالم الفريد",
    image: "/images/wp/alalamalfared-985cef92.webp",
    alt: "تصميم موقع العالم الفريد للمقاولات والألومنيوم والزجاج",
    href: "/سابقة أعمالنا/شركةالعالم-الفريد/",
  },
  {
    title: "الكو العربية للمصاعد",
    image: "/images/wp/alcoarabia-hero-2fa3b301.webp",
    alt: "تصميم موقع الكو العربية لتركيب وصيانة المصاعد",
    href: "/سابقة أعمالنا/الكو-العربية-للمصاعد/",
  },
  {
    title: "الركن الثمين",
    image: "/images/wp/rknthmin-866fa962.webp",
    alt: "تصميم موقع الركن الثمين للمجوهرات والذهب",
    href: "/سابقة أعمالنا/الركن-الثمين/",
  },
  {
    title: "Glow & Go",
    image: "/images/wp/gglowandgo-hero-4cafd099.webp",
    alt: "تصميم موقع gg جلو اند جو",
    href: null,
  },
];

const PROCESS_STEPS = [
  {
    n: "1",
    title: "فهم النشاط",
    desc: "نجمع هدف الموقع والعملاء المستهدفين والمنافسين، ونتفق على ما سيحسب نجاحًا للموقع، مثل عدد الطلبات أو المبيعات.",
  },
  {
    n: "2",
    title: "هيكل الصفحات",
    desc: "نحدد الصفحات المطلوبة ومسار الزائر من أول زيارة إلى طلب العرض، ونرتب الكلمات التي ستستهدفها كل صفحة.",
  },
  {
    n: "3",
    title: "التصميم",
    desc: "نعرض عليك شكل الصفحات الرئيسية قبل البرمجة. لا نبدأ البناء إلا بعد أن تعتمد التصميم.",
  },
  {
    n: "4",
    title: "البرمجة والاختبار",
    desc: "نبني الموقع ونجربه على الموبايل والمتصفحات، ونراجع السرعة والروابط والنماذج قبل أن يراه أي زائر.",
  },
  {
    n: "5",
    title: "الإطلاق",
    desc: "نرفع الموقع ونربطه بالنطاق والبريد وأدوات التتبع، ونتابع معك أول أسابيع التشغيل لإصلاح أي ملاحظة.",
  },
];

const COMPARISON_ROWS = [
  {
    label: "الشكل",
    template: "يشبه آلاف المواقع التي اشترت القالب نفسه",
    custom: "مبني على هوية نشاطك وجمهورك وطريقة بيعه",
  },
  {
    label: "السرعة",
    template: "يحمل إضافات وملفات لا تحتاجها، فيثقل التحميل",
    custom: "نُحمّل ما يحتاجه الموقع فقط ونضغط الصور والملفات",
  },
  {
    label: "هيكل البحث",
    template: "عناوين وصفحات جاهزة لا تخدم كلماتك",
    custom: "صفحة لكل نية بحث، بعناوين وروابط داخلية مخططة",
  },
  {
    label: "التعديل لاحقًا",
    template: "أي تعديل قد يكسر التصميم ويحتاج مبرمجًا",
    custom: "لوحة تحكم واضحة تعدّل منها النصوص والصور",
  },
  {
    label: "التكلفة",
    template: "أقل في البداية، وأعلى عند الإصلاح والتحسين",
    custom: "أعلى قليلًا في البداية، وتشمل الهيكل والسيو",
  },
];

const BUILD_PARAS = [
  {
    icon: Server,
    text: "نبني أغلب المواقع على ووردبريس، لأنها النظام الذي تستطيع أن تجد له مبرمجًا في أي وقت، ولا تربطك بشركة واحدة. وتُدار لوحة التحكم بالعربية، وتستطيع إضافة صفحة أو تعديل صورة بنفسك بعد أن نشرح لك الخطوات. أما المتاجر فتُبنى على ووكومرس أو منصة تجارة إلكترونية مناسبة لحجم المنتجات وطريقة الشحن والدفع التي تعمل بها.",
  },
  {
    icon: LayoutTemplate,
    text: "وفي التصميم نستخدم أدوات بناء صفحات تسمح لنا بتعديل شكل أي قسم لاحقًا دون إعادة بناء الموقع من جديد، مع الحفاظ على سرعة التحميل. ونركّب فقط الإضافات التي يحتاجها الموقع فعلًا، لأن كل إضافة زائدة تثقل الموقع وتفتح بابًا لمشكلة أمنية.",
  },
  {
    icon: Globe,
    text: "ونساعدك في تجهيز ما قبل البناء: اسم النطاق (الدومين) وتسجيله باسمك، والاستضافة المناسبة لحجم الزيارات المتوقع، وشهادات الأمان SSL، والبريد الإلكتروني الرسمي على النطاق نفسه، وحسابات جوجل أناليتكس وسيرش كونسول لمتابعة الزيارات. كل هذه الحسابات تُسجَّل باسمك وتُسلَّم لك، لا تبقى باسم الشركة المنفذة.",
  },
];

const SUCCESS_FACTORS = [
  {
    icon: Gauge,
    title: "سرعة التحميل",
    desc: "ضغط الصور واستخدام كاش وتقليل الإضافات غير الضرورية، لأن الصفحة البطيئة تُغلق قبل أن تُقرأ وتخسر ترتيبها.",
  },
  {
    icon: Search,
    title: "بنية تفهمها محركات البحث",
    desc: "عنوان رئيسي واحد لكل صفحة، عناوين فرعية مرتبة، روابط داخلية بين الصفحات المتصلة، وخريطة موقع واضحة.",
  },
  {
    icon: MessageCircle,
    title: "إقناع الزائر",
    desc: "عنوان يقول ما تقدمه من أول نظرة، أعمال حقيقية، أسئلة شائعة تجيب عن اعتراضات العميل، ودعوة واضحة للتواصل.",
  },
  {
    icon: ShieldCheck,
    title: "أمان واستقرار",
    desc: "شهادة SSL وتحديثات للنظام والإضافات ونسخ احتياطي، حتى لا يتوقف موقعك أو يُخترق دون أن تعرف.",
  },
];

const MEASURE_PARAS = [
  "الموقع ليس مشروعًا ينتهي عند التسليم، بل أداة تحتاج متابعة. نتفق معك قبل البناء على الأرقام التي سنقيسها، ونضع أدوات القياس من أول يوم حتى يكون لدينا خط أساس نقارن به.",
  "أول هذه الأرقام هو عدد الزيارات من البحث المجاني: هل يزيد كل شهر أم ثابت؟ والثاني عدد الطلبات أو المكالمات أو رسائل واتساب القادمة من الموقع، وهو الرقم الأهم لأنه يمثل عملاء فعلاء. والثالث الصفحات التي يدخل منها الناس، لنعرف أي خدمة يبحث عنها السوق فعلًا. والرابع نسبة الزوار الذين يتركون الموقع سريعًا، لأنها تكشف صفحة بطيئة أو محتوى لا يجيب عن السؤال. والخامس سرعة التحميل على الموبايل، وهي التي تحدد إن كان الزائر سيبقى أصلًا.",
  "هذه الأرقام هي ما نراجعه معك شهريًا، وهي التي تحدد الخطوة التالية: صفحة جديدة، أو تحسين صفحة موجودة، أو تغيير في طريقة عرض الخدمة. أي شركة تعدك بمركز أول في جوجل خلال مدة قصيرة دون أن تنظر إلى هذه الأرقام، فهي تعدك بشيء لا تملكه.",
];

const SEO_STEPS = [
  {
    n: "1",
    title: "كلمة أساسية لكل صفحة.",
    desc: "نختار الكلمة التي يبحث بها العميل فعلًا عن هذه الخدمة، ونتأكد أن صفحة أخرى في الموقع لا تستهدف الكلمة نفسها حتى لا تنافس صفحاتنا بعضها.",
  },
  {
    n: "2",
    title: "عنوان رئيسي واحد ووصف واضح.",
    desc: "العنوان الرئيسي يقول الخدمة والمدينة، والعناوين الفرعية تقسم الصفحة إلى أجزاء يجيب كل منها عن سؤال. ثم نكتب وصف الصفحة الذي يظهر في نتائج البحث ليجعل العميل يختارنا من بين النتائج.",
  },
  {
    n: "3",
    title: "محتوى يجيب عن السؤال كاملًا.",
    desc: "من يبحث عن سعر تصميم موقع يريد أن يعرف العوامل والمدى السعري، لا أن يقرأ عبارات عامة. لذلك نكتب التفاصيل: ما يشمله السعر، وما لا يشمله، وما الذي يغيّره.",
  },
  {
    n: "4",
    title: "روابط داخلية بين الصفحات.",
    desc: "كل صفحة خدمة تربط إلى الصفحات القريبة منها وإلى المقالات التي تشرح التفاصيل، والصفحات القديمة تربط إليها. هذه الروابط تنقل قوة الموقع إلى الصفحة الجديدة وتسهّل على الزائر الوصول.",
  },
  {
    n: "5",
    title: "صور مضغوطة بأسماء واضحة.",
    desc: "الصورة تُضغط قبل الرفع، ويُكتب لها وصف بالعربية يشرح ما فيها، لأنها تظهر في نتائج الصور وتزيد الزيارات.",
  },
  {
    n: "6",
    title: "خريطة موقع وربط بأدوات جوجل.",
    desc: "نرسل خريطة الموقع إلى سيرش كونسول، ونتابع الفهرسة والتغطية والأخطاء، حتى نعرف أن صفحات الموقع ظهرت فعلًا في البحث.",
  },
  {
    n: "7",
    title: "بيانات منظمة للصفحة.",
    desc: "نضيف بيانات توضح لجوجل نوع الصفحة والأسئلة والأجوبة الموجودة بها، ما يساعد على ظهورها بشكل أوضح في النتائج.",
  },
];

const NINETY_DAYS = [
  "بعد نشر الموقع تبدأ مرحلة لا تقل أهمية عن البناء. في الشهر الأول نتابع الفهرسة ونصلح أي خطأ في الروابط أو الصفحات، ونتأكد أن النماذج تصل إلى بريدك وأن أزرار الواتساب تعمل على الهاتف. ونراجع سرعة التحميل بعد أن صار الموقع عليه زيارات حقيقية، لأن الأرقام الحقيقية تختلف عن أرقام الاختبار.",
  "في الشهر الثاني نبدأ في قراءة الأرقام: من أين يأتي الزوار، وأي صفحة يفتحون، وأي كلمة ظهرت بها الصفحة في جوجل. عندها نعرف هل يحتاج الموقع صفحة جديدة تستهدف نية بحث لم نغطها، أم أن صفحة موجودة تحتاج محتوى أطول وإجابة أوضح.",
  "في الشهر الثالث نضع خطة الأشهر التالية: صفحات جديدة، مقالات تخدم نفس العميل، وتحسين الصفحات التي وصلت إلى الصفحة الثانية أو الثالثة في النتائج ولم تدخل الأولى بعد. هذا العمل التدريجي هو ما يبني ترتيبًا ثابتًا، وليس دفعة واحدة ثم توقف.",
];

const PRICING_TYPES = [
  {
    title: "موقع تعريفي للشركات",
    desc: "صفحات تعرّف بنشاطك وخدماتك وأعمالك وطرق التواصل، وتبني ثقة العميل قبل أن يتصل.",
  },
  {
    title: "متجر إلكتروني",
    desc: "عرض المنتجات وتصنيفاتها، وسلة شراء ودفع، وربط الشحن، وصفحات منتجات مكتوبة للبحث.",
  },
  {
    title: "موقع مع تطبيق ويب",
    desc: "حجز أو حساب عميل أو لوحة إدارة أو ربط بنظام داخلي، ويُبنى على مقاس النشاط.",
  },
];

const PRICE_FACTORS = [
  {
    title: "عدد الصفحات وهيكلها",
    desc: "موقع من خمس صفحات غير موقع من عشرين، والفرق ليس في التصميم فقط بل في كتابة المحتوى وضبط كل صفحة للبحث.",
  },
  {
    title: "كتابة المحتوى",
    desc: "أن نكتبه نحن أم يصلك جاهزًا منك. المحتوى نصف قيمة الصفحة في البحث.",
  },
  {
    title: "عدد اللغات",
    desc: "كل لغة تحتاج نسخة مترجمة ومضبوطة، فتزيد الصفحات والعمل.",
  },
  {
    title: "الوظائف الخاصة",
    desc: "الحجز، الدفع، حساب العميل، لوحة الإدارة، الربط بأنظمة خارجية. كل وظيفة تحتاج بناءً واختبارًا.",
  },
  {
    title: "التصميم",
    desc: "قالب مضبوط على هويتك، أو تصميم مرسوم من الصفر لكل صفحة.",
  },
  {
    title: "النطاق والاستضافة",
    desc: "يُدفعان سنويًا، ويختلف السعر حسب حجم الموقع وعدد الزيارات المتوقع ومكان استضافة الجمهور.",
  },
  {
    title: "الصيانة بعد التسليم",
    desc: "التحديثات والنسخ الاحتياطي وإصلاح الأعطال، وتُحدد شهريًا أو سنويًا في العقد.",
  },
  {
    title: "السيو بعد الإطلاق",
    desc: "تجهيز تقني مرة واحدة عند البناء، أو عمل مستمر شهريًا.",
  },
];

const CHOOSE_CHECKS = [
  {
    title: "أعمال حقيقية تستطيع فتحها",
    desc: "روابط مواقع منفذة فعلًا، لا صور تصميمات فقط. تصفح موقعين أو ثلاثة على هاتفك.",
  },
  {
    title: "نطاق عمل مكتوب",
    desc: "قائمة الصفحات والمميزات ومدة التسليم وعدد جولات التعديل، قبل أن تدفع أي مبلغ.",
  },
  {
    title: "ملكية كاملة للموقع",
    desc: "النطاق والاستضافة والموقع باسمك، وتحصل على بيانات الدخول كاملة عند التسليم.",
  },
  {
    title: "تجهيز السيو من البداية",
    desc: "أن يكون الهيكل والعناوين والسرعة جزءًا من التنفيذ، لا خدمة منفصلة تدفع لها لاحقًا.",
  },
  {
    title: "اختبار على الموبايل",
    desc: "لأن أغلب زوار المواقع في مصر يتصفحون من الهاتف.",
  },
  {
    title: "دعم بعد الإطلاق",
    desc: "اتفاق واضح على من يصلح العطل ومتى، وما المشمول وما غير المشمول.",
  },
];

const MISTAKES = [
  {
    title: "البدء بالتصميم قبل الهيكل.",
    desc: "عندما يُرسم الشكل قبل تحديد الصفحات وكلمات البحث، ينتهي المشروع بموقع جميل لا يستهدف أي كلمة، ثم يحتاج إعادة بناء بعد أشهر.",
  },
  {
    title: "نقل المحتوى القديم كما هو.",
    desc: "نصوص مكتوبة منذ سنوات لا تجيب عن سؤال العميل اليوم، ولا تحمل الكلمات التي يبحث بها. نقل النص دون مراجعته يعني نقل المشكلة.",
  },
  {
    title: "عدم تسجيل النطاق والاستضافة باسمك.",
    desc: "عندما يبقى النطاق باسم الشركة المنفذة، تصبح أنت مرتبطًا بها حتى لو أردت الانتقال. سجّله باسمك أو باسم شركتك من أول يوم.",
  },
  {
    title: "إهمال الموبايل.",
    desc: "صفحة تبدو ممتازة على شاشة الكمبيوتر قد تنكسر على الهاتف، وأغلب زوارك من الهاتف.",
  },
  {
    title: "ترك الموقع بلا نسخ احتياطي.",
    desc: "عطل واحد أو خطأ في إضافة قد يمحو المحتوى. النسخ الاحتياطي الدوري ليس رفاهية.",
  },
];

const CLIENTS = [
  "ان مصر دوت كوم",
  "Audiomisr",
  "مؤسسة المشكاة للنجف والفيرفورجيه",
  "شركة المصرية لنقل الأثاث",
  "شركة النسور لنقل الأثاث",
  "شركة الشمري للنقليات",
  "شركة المحترف للتنظيف والتعقيم",
  "I.P.S Petroleum Services",
];

const RELATED_SERVICES = [
  { label: "تصميم مواقع انترنت", href: "/تصميم-مواقع-أنترنت/" },
  { label: "تصميم المتاجر الإلكترونية", href: "/المتاجر-الالكترونيه/" },
  { label: "تحسين محركات البحث SEO", href: "/تحسين-محركات-البحث-seo/" },
  { label: "برمجة التطبيقات", href: "/برمجة-التطبيقات/" },
  { label: "التسويق الإلكتروني", href: "/التسويق-الالكتروني-2/" },
  { label: "تصميم الهويات التجارية", href: "/تصميم-الهويات-التجارية/" },
  { label: "جميع خدماتنا", href: "/خدماتنا/" },
];

const EGYPT_FAQS: FaqEntry[] = [
  {
    q: "كم تكلفة تصميم موقع شركة في مصر؟",
    a: "لكل مشروع سعره، لأن السعر يتحدد بعد معرفة نوع النشاط وحجم الموقع وعدد الصفحات والوظائف المطلوبة. نراجع تفاصيل مشروعك، ثم نرسل لك عرض سعر مكتوبًا قبل أن نبدأ.",
  },
  {
    q: "كم تستغرق مدة تصميم موقع شركة؟",
    a: "تختلف حسب عدد الصفحات وسرعة اعتماد التصميم وتسليم المحتوى والصور. نحدد لك مدة التسليم مكتوبة بعد معرفة تفاصيل المشروع، ونوضح ما يمكن أن يؤخرها مثل تأخر النصوص أو الصور من جانبك.",
  },
  {
    q: "هل يعمل الموقع على الموبايل؟",
    a: "نعم. نصمم ونختبر كل صفحة على الهاتف والتابلت وسطح المكتب قبل التسليم، لأن أغلب الزوار يتصفحون من هواتفهم.",
  },
  {
    q: "هل أستطيع تعديل الموقع بنفسي بعد التسليم؟",
    a: "نعم. نسلّمك لوحة تحكم بالعربية ونشرح لك كيف تضيف صفحة أو منتجًا أو مقالًا وتعدّل النصوص والصور دون الحاجة إلى مبرمج.",
  },
  {
    q: "هل يظهر الموقع في جوجل بعد التسليم؟",
    a: "نجهّز الموقع تقنيًا للظهور: العناوين والوصف والروابط الداخلية والسرعة وخريطة الموقع. أما الترتيب في النتائج فيعتمد أيضًا على المحتوى والمنافسة ومرور الوقت، ولا يمكن لأي شركة أن تضمن المركز الأول.",
  },
  {
    q: "هل النطاق والاستضافة مشمولان في السعر؟",
    a: "النطاق والاستضافة يُدفعان سنويًا حسب الباقة، ونوضحهما في عرض السعر. ويكونان باسمك، وتحصل على بيانات الدخول عند التسليم.",
  },
  {
    q: "ماذا يحدث إذا تعطل الموقع بعد التسليم؟",
    a: "نتفق في العقد على مدة الدعم وما يشمله، ونصلح الأعطال التي تقع ضمنه. ننصح أيضًا بنسخ احتياطي دوري وتحديثات منتظمة لتقليل احتمال الأعطال.",
  },
  {
    q: "هل تصممون مواقع للشركات في السعودية؟",
    a: "نعم. عملاؤنا في مصر والسعودية، ونصمم الموقع بالعربية أو بلغتين حسب السوق المستهدف.",
  },
  {
    q: "هل أحتاج إلى كتابة محتوى الموقع بنفسي؟",
    a: "يمكن أن يصل المحتوى منك، ونراجعه ونعيد ترتيبه ليناسب البحث، أو نكتبه من فريقنا بعد جلسة نفهم فيها نشاطك وعملاءك وأسعارك.",
  },
  {
    q: "هل تُنشئون متجرًا إلكترونيًا كاملًا بوسائل الدفع والشحن؟",
    a: "نعم، نجهّز المتجر وربط بوابات الدفع وشركات الشحن وإدارة المخزون والطلبات، ونجربه بعملية شراء حقيقية قبل التسليم.",
  },
  {
    q: "هل يمكن نقل موقعي الحالي إلى تصميم جديد دون فقدان ترتيبه في جوجل؟",
    a: "نعم في أغلب الحالات، بشرط عمل خطة تحويل للروابط القديمة إلى الجديدة ومتابعة البحث بعد النقل. نراجع الموقع الحالي أولًا ونوضح ما يمكن الحفاظ عليه.",
  },
  {
    q: "كيف أطلب عرض سعر؟",
    a: "أرسل لنا على واتساب نوع النشاط، والصفحات التي تحتاجها، وهل لديك نطاق واستضافة، وأي أمثلة لمواقع تعجبك. نرد بخطة مبدئية وعرض سعر مكتوب.",
  },
];

export default function WebDesignEgyptView() {
  const heroImage = "/images/wp/rknthmin-866fa962.webp";
  const heroDims = getImgDims(heroImage);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: EGYPT_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. Custom Hero with real project screenshot + CTAs */}
      <section className="bg-editorial-dark bg-[#070708] text-white pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-white/10 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-[#e11d35]/14 blur-[130px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0 w-[360px] h-[360px] rounded-full bg-[#e11d35]/10 blur-[120px] pointer-events-none"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <nav
            aria-label="مسار التنقل"
            className="flex flex-wrap items-center gap-2 text-xs text-zinc-300 mb-5"
          >
            <Link href="/" className="hover:text-white inline-flex items-center gap-1 min-h-[44px] py-2 px-1">
              الرئيسية
            </Link>
            <span className="text-zinc-500">/</span>
            <span className="text-[#ff8a98] font-semibold">شركة تصميم مواقع في مصر</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
                <span className="w-8 h-[2px] bg-[#e11d35]" />
                شركة تصميم مواقع في مصر
              </p>
              <h1 className="text-3xl sm:text-5xl xl:text-[52px] font-black leading-[1.25] text-white text-balance">
                شركة تصميم مواقع <span className="text-[#ff475f]">في مصر</span>
                <span className="block text-2xl sm:text-3xl xl:text-4xl mt-2 text-zinc-200">
                  للشركات والمتاجر الإلكترونية
                </span>
              </h1>
              <p className="text-zinc-200 text-base sm:text-lg leading-relaxed max-w-2xl">
                نحن كيان ميديا، شركة تصميم مواقع في مصر والسعودية، ولدينا أكثر من 15 عامًا في
                تصميم وبرمجة المواقع. نصمم موقعك ليخدم هدفًا واحدًا: أن يجد العميل ما يبحث عنه
                ويتواصل معك. تصميم يناسب نشاطك، وسرعة تحميل جيدة على الموبايل، وتجهيز كامل لمحركات
                البحث من أول يوم.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/طلب-عرض-سعر/"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#e11d35] hover:bg-[#be1227] text-white text-sm font-extrabold shadow-[0_12px_30px_-10px_rgba(225,29,53,0.55)] transition-colors min-h-[48px]"
                >
                  اطلب عرض سعر
                  <ArrowLeft className="w-4 h-4" />
                </Link>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#007a52] hover:bg-[#006342] text-white text-sm font-bold transition-colors min-h-[48px]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  تواصل واتساب
                </a>
                <a
                  href={`tel:${KAYAN_BRAND.phone}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 text-white text-sm font-bold transition-colors min-h-[48px]"
                >
                  <Phone className="w-4 h-4 text-[#ff6b7d]" />
                  اتصال: <span dir="ltr">{KAYAN_BRAND.phone}</span>
                </a>
                <Link
                  href="/سابقة-الاعمال/"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/90 hover:bg-white text-[#070708] text-sm font-extrabold transition-colors min-h-[48px]"
                >
                  شاهد أعمالنا
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl p-1.5 bg-gradient-to-br from-white/20 via-white/5 to-[#e11d35]/25 shadow-[0_28px_75px_-20px_rgba(0,0,0,0.95)]">
                <div className="rounded-[14px] overflow-hidden bg-[#121218] border border-white/10">
                  <div className="h-9 px-4 bg-[#181820] border-b border-white/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#e11d35]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                    </div>
                    <span dir="ltr" className="text-[11px] font-mono text-zinc-300 truncate">
                      rknthmin.com.sa
                    </span>
                    <span className="text-[10px] font-bold text-zinc-400 shrink-0">الركن الثمين</span>
                  </div>
                  <img
                    src={heroImage}
                    srcSet={getSrcSet(heroImage)}
                    sizes="(max-width: 1024px) 100vw, 460px"
                    width={heroDims.width}
                    height={heroDims.height}
                    alt="تصميم موقع الركن الثمين للمجوهرات والذهب — كيان ميديا"
                    loading="eager"
                    decoding="async"
                    className="w-full h-auto object-contain bg-[#0b0b0f]"
                  />
                </div>
              </div>
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 space-y-2.5">
                <p className="text-base font-black text-white">اطلب عرض سعر لمشروعك</p>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  أرسل لنا نوع الموقع الذي تريده وما يقدمه نشاطك، وسنرد عليك بخطة وعرض سعر.
                </p>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-emerald-300 hover:text-emerald-200 transition-colors min-h-[40px]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  تواصل واتساب: {KAYAN_BRAND.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats strip */}
      <section className="bg-[#0e0e11] text-white border-b border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { v: "+15 عامًا", l: "خبرة في تصميم المواقع" },
            { v: "مصر والسعودية", l: "عملاؤنا في السوقين" },
            { v: "موقع + سيو", l: "تجهيز لمحركات البحث مع التصميم" },
            { v: "متجاوب", l: "يعمل على الموبايل والتابلت" },
          ].map((st, idx) => (
            <div
              key={st.l}
              className={`pr-4 ${idx === 0 ? "border-r-2 border-[#e11d35]" : "border-r border-white/15"}`}
            >
              <div className="text-lg sm:text-2xl font-black leading-tight text-white">{st.v}</div>
              <p className="text-xs sm:text-sm text-zinc-300 mt-1">{st.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. What you get */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              ما الذي تحصل عليه
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              ما الذي تحصل عليه من شركة تصميم مواقع في مصر؟
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              موقع الشركة هو أول ما يراه العميل قبل أن يتصل بك. في كيان ميديا نبني الموقع حسب نشاطك
              وجمهورك، لا من قالب جاهز يشبه كل المواقع. نبدأ بفهم ما تبيعه ولمن، ثم نرسم صفحات
              تقود الزائر إلى طلب عرض سعر أو إلى الشراء. وفي كل مشروع نعمل على ستة أشياء أساسية.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHAT_YOU_GET.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.n}
                  className="p-6 rounded-2xl bg-[#f6f6f8] border border-black/10 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="w-11 h-11 rounded-xl bg-[#070708] text-white flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="font-mono text-lg font-black text-[#e11d35]">
                      {String(item.n).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-[#070708]">{item.title}</h3>
                  <p className="text-sm text-zinc-700 leading-relaxed">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Why Egypt businesses need a website */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              أهمية الموقع لنشاطك
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              لماذا يحتاج نشاطك في مصر إلى موقع إلكتروني احترافي؟
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5">
            {WHY_EGYPT_PARAS.map((p, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-black/10 p-6 sm:p-8 flex items-start gap-4"
              >
                <span className="w-10 h-10 rounded-xl bg-[#e11d35]/10 text-[#b51226] flex items-center justify-center shrink-0 font-mono font-black">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-sm sm:text-base text-zinc-800 leading-[1.95]">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Site types */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              أنواع المواقع
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              أنواع المواقع التي نصممها
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              الموقع الذي يناسب مكتب محاماة غير الذي يناسب متجر ملابس. لذلك لا نبدأ بالقالب، بل بنوع
              النشاط وما يريده العميل من الموقع. هذه الأنواع التي نعمل عليها أكثر من غيرها.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SITE_TYPES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="p-6 rounded-2xl bg-[#f6f6f8] border border-black/10 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-xl bg-[#070708] text-white flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="text-lg sm:text-xl font-black text-[#070708]">{item.title}</h3>
                  </div>
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    {item.desc}
                    {item.link && (
                      <>
                        {" "}
                        <Link
                          href={item.link.href}
                          className="font-extrabold text-[#b51226] hover:underline"
                        >
                          {item.link.label}
                        </Link>
                        .
                      </>
                    )}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Portfolio project cards */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              نماذج من أعمالنا
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              بعض أعمال كيان ميديا
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.9]">
              شاهد أعمالنا — مواقع حقيقية نفذناها لعملاء في مصر والسعودية.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROJECTS.map((proj) => {
              const dims = getImgDims(proj.image);
              const inner = (
                <>
                  <div className="aspect-[16/10] bg-[#0b0b0f] overflow-hidden border-b border-black/10">
                    <img
                      src={proj.image}
                      srcSet={getSrcSet(proj.image)}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                      width={dims.width}
                      height={dims.height}
                      alt={proj.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain bg-[#0b0b0f] group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2">
                    <p className="font-extrabold text-sm text-[#070708]">{proj.title}</p>
                    {proj.href && (
                      <ArrowLeft className="w-4 h-4 text-[#e11d35] shrink-0 group-hover:-translate-x-1 transition-transform" />
                    )}
                  </div>
                </>
              );
              return proj.href ? (
                <Link
                  key={proj.title}
                  href={proj.href}
                  className="group rounded-2xl bg-white border border-black/10 hover:border-[#e11d35] overflow-hidden transition-colors flex flex-col"
                >
                  {inner}
                </Link>
              ) : (
                <div
                  key={proj.title}
                  className="group rounded-2xl bg-white border border-black/10 overflow-hidden flex flex-col"
                >
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Process steps */}
      <section className="py-14 sm:py-20 bg-[#070708] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#e11d35]" />
              مراحل العمل
            </p>
            <h2 className="text-2xl sm:text-4xl font-black leading-tight">
              مراحل العمل من الفكرة إلى الموقع
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step) => (
              <article
                key={step.n}
                className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3"
              >
                <span className="inline-flex w-11 h-11 rounded-xl bg-[#e11d35] text-white font-mono font-black items-center justify-center">
                  {String(step.n).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-black text-white">{step.title}</h3>
                <p className="text-sm text-zinc-300 leading-relaxed">{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Template vs custom comparison table */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              مقارنة عملية
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              قالب جاهز أم تصميم خاص؟ الفرق الذي يظهر في النتيجة
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              السؤال الأول الذي يسأله معظم العملاء: لماذا أدفع في تصميم خاص والقالب الجاهز أرخص؟
              الإجابة ليست في الشكل فقط، بل في ثلاثة أشياء تظهر بعد النشر: سرعة الموقع، وترتيبه في
              البحث، وقدرتك على التعديل.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-black/10 shadow-sm">
            <table className="w-full min-w-[680px] text-right border-collapse">
              <thead>
                <tr className="bg-[#070708] text-white">
                  <th className="p-4 sm:p-5 text-sm font-black w-[18%]">المقارنة</th>
                  <th className="p-4 sm:p-5 text-sm font-black w-[38%]">
                    <span className="inline-flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-zinc-400" />
                      قالب جاهز
                    </span>
                  </th>
                  <th className="p-4 sm:p-5 text-sm font-black w-[44%] bg-[#e11d35]">
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                      تصميم خاص من كيان ميديا
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/8">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr key={row.label} className={idx % 2 === 1 ? "bg-[#f6f6f8]" : "bg-white"}>
                    <td className="p-4 sm:p-5 text-sm font-black text-[#070708]">{row.label}</td>
                    <td className="p-4 sm:p-5 text-sm text-zinc-600 leading-relaxed">
                      {row.template}
                    </td>
                    <td className="p-4 sm:p-5 text-sm text-[#070708] font-semibold leading-relaxed bg-[#e11d35]/[0.045]">
                      {row.custom}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="rounded-2xl bg-[#f6f6f8] border border-black/10 border-r-4 border-r-[#e11d35] p-5 sm:p-6 text-sm text-zinc-700 leading-[1.9]">
            القالب ليس عيبًا في كل الحالات. مشروع صغير بميزانية محدودة ووقت قصير قد يبدأ بقالب
            مضبوط، ثم ينتقل إلى تصميم خاص عند التوسع. ونقول لك هذا بصراحة قبل التعاقد، لا بعده.
          </p>
        </div>
      </section>

      {/* 9. How we build */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              التقنية والبناء
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              بماذا نبني الموقع؟
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {BUILD_PARAS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <article
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-black/10 space-y-3"
                >
                  <span className="w-11 h-11 rounded-xl bg-[#070708] text-white flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <p className="text-sm text-zinc-700 leading-[1.9]">{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. What makes a successful website */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              معايير النجاح
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              ما الذي يميز موقعًا ينجح في جوجل وفي المبيعات؟
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              الموقع الجميل الذي لا يظهر لأحد لا يخدم نشاطك، والموقع الذي يظهر ولا يقنع الزائر لا
              يجلب عملاء. لذلك نضبط أربعة أشياء معًا في كل مشروع.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {SUCCESS_FACTORS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="p-6 rounded-2xl bg-[#f6f6f8] border border-black/10 flex items-start gap-4"
                >
                  <span className="w-11 h-11 rounded-xl bg-[#070708] text-white flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="space-y-2">
                    <h3 className="text-base sm:text-lg font-black text-[#070708]">{item.title}</h3>
                    <p className="text-sm text-zinc-700 leading-relaxed">{item.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="text-sm sm:text-base text-zinc-700 leading-[1.9]">
            وللتفاصيل الكاملة عن تجهيز الموقع للبحث اقرأ صفحة{" "}
            <Link
              href="/تحسين-محركات-البحث-seo/"
              className="font-extrabold text-[#b51226] hover:underline"
            >
              تحسين محركات البحث SEO
            </Link>
            .
          </p>
        </div>
      </section>

      {/* 11. Measuring success */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              القياس والمتابعة
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              كيف نقيس نجاح الموقع بعد النشر؟
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {MEASURE_PARAS.map((p, idx) => (
              <article
                key={idx}
                className="p-6 rounded-2xl bg-white border border-black/10 space-y-3"
              >
                <span className="font-mono text-lg font-black text-[#e11d35]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-sm text-zinc-700 leading-[1.9]">{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Preparing each page for Google */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              تجهيز الصفحات للبحث
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              كيف نجهّز كل صفحة للظهور في جوجل؟
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.9]">
              تجهيز الصفحة للبحث ليس إضافة برنامج، بل خطوات تُنفَّذ على كل صفحة قبل نشرها. هذه هي
              الخطوات التي نعمل بها في كل مشروع.
            </p>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SEO_STEPS.map((step) => (
              <li
                key={step.n}
                className="p-5 rounded-2xl bg-[#f6f6f8] border border-black/10 flex items-start gap-4"
              >
                <span className="w-10 h-10 rounded-xl bg-[#e11d35] text-white font-mono font-black flex items-center justify-center shrink-0">
                  {step.n}
                </span>
                <p className="text-sm text-zinc-700 leading-[1.9]">
                  <strong className="text-[#070708]">{step.title}</strong> {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 13. First 90 days */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              بعد الإطلاق
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              أول تسعين يومًا بعد الإطلاق
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {NINETY_DAYS.map((p, idx) => (
              <article
                key={idx}
                className="p-6 rounded-2xl bg-white border border-black/10 space-y-3"
              >
                <span className="inline-flex items-center gap-2 text-xs font-extrabold text-[#b51226]">
                  <span className="w-6 h-[2px] bg-[#e11d35]" />
                  {idx === 0 ? "الشهر الأول" : idx === 1 ? "الشهر الثاني" : "الشهر الثالث"}
                </span>
                <p className="text-sm text-zinc-700 leading-[1.9]">{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Pricing factors */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              التكلفة بشفافية
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              أسعار تصميم المواقع في مصر
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              لا يوجد سعر واحد يناسب كل المواقع.
              <br />
              لكل نشاط احتياجاته، وحجم العمل هو ما يحدد السعر.
              <br />
              نبدأ بفهم نشاطك وحجم موقعك والوظائف التي تحتاجها، ثم يصلك عرض سعر مكتوب وواضح قبل أن
              يبدأ العمل.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PRICING_TYPES.map((item) => (
              <article
                key={item.title}
                className="p-6 rounded-2xl bg-[#f6f6f8] border border-black/10 space-y-2"
              >
                <h3 className="text-lg font-black text-[#070708]">{item.title}</h3>
                <p className="text-sm text-zinc-700 leading-relaxed">{item.desc}</p>
              </article>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-black text-[#070708]">ما الذي يغيّر السعر؟</h3>
            <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
              هذه البنود، وكلها تُراجع معك قبل أن يصلك العرض:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PRICE_FACTORS.map((item) => (
                <li
                  key={item.title}
                  className="p-5 rounded-2xl bg-white border border-black/10 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#e11d35] shrink-0 mt-1" />
                  <p className="text-sm text-zinc-700 leading-relaxed">
                    <strong className="text-[#070708]">{item.title}</strong> {item.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 15. How to choose a company */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              قبل التعاقد
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              كيف تختار شركة تصميم مواقع في مصر؟
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.95]">
              قبل أن تتعاقد مع أي شركة، اطلب منها هذه الأشياء. إن لم تجدها عند شركة، فهذا مؤشر تحتاج
              أن تنتبه له. وهي ما نلتزم بتقديمه في كيان ميديا.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CHOOSE_CHECKS.map((item) => (
              <li
                key={item.title}
                className="p-5 rounded-2xl bg-white border border-black/10 flex items-start gap-3"
              >
                <CheckCircle2 className="w-4 h-4 text-[#e11d35] shrink-0 mt-1" />
                <p className="text-sm text-zinc-700 leading-relaxed">
                  <strong className="text-[#070708]">{item.title}</strong> {item.desc}
                </p>
              </li>
            ))}
          </ul>
          <p className="text-sm sm:text-base text-zinc-700 leading-[1.9]">
            ولمقارنة أوسع بين الخيارات المتاحة في السوق، اقرأ دليلنا{" "}
            <Link
              href="/شركة-تصميم-مواقع/"
              className="font-extrabold text-[#b51226] hover:underline"
            >
              كيفية اختيار شركة تصميم مواقع مثالية
            </Link>
            ، وصفحة{" "}
            <Link
              href="/أفضل-شركات-تصميم-مواقع-انترنت/"
              className="font-extrabold text-[#b51226] hover:underline"
            >
              أفضل شركات تصميم مواقع انترنت
            </Link>
            .
          </p>
        </div>
      </section>

      {/* 16. Mistakes */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              أخطاء شائعة
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              أخطاء تدفع ثمنها بعد التسليم
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.9]">
              هذه الأخطاء تتكرر في مشاريع كثيرة نراها، وكل واحد منها يكلف وقتًا ومالًا يمكن تجنبه
              من البداية.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MISTAKES.map((item) => (
              <article
                key={item.title}
                className="p-5 rounded-2xl bg-[#f6f6f8] border border-black/10 border-r-4 border-r-[#e11d35] flex items-start gap-3"
              >
                <AlertTriangle className="w-5 h-5 text-[#e11d35] shrink-0 mt-0.5" />
                <p className="text-sm text-zinc-700 leading-[1.9]">
                  <strong className="text-[#070708]">{item.title}</strong> {item.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 17. More clients proof */}
      <section className="py-14 sm:py-20 bg-[#070708] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-7">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#ff8a98] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#e11d35]" />
              ثقة عملائنا
            </p>
            <h2 className="text-2xl sm:text-4xl font-black leading-tight">من أعمالنا</h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-[1.9]">
              نفذنا مواقع لشركات في مجالات مختلفة: النقل والتنظيف والتموين والفنادق والبترول.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {CLIENTS.map((client) => (
              <span
                key={client}
                className="px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/12 text-sm font-bold text-zinc-200"
              >
                {client}
              </span>
            ))}
          </div>
          <Link
            href="/سابقة-الاعمال/"
            className="inline-flex items-center gap-2 text-sm font-extrabold text-[#ff8a9b] hover:text-white transition-colors"
          >
            شاهد جميع الأعمال ←
          </Link>
        </div>
      </section>

      {/* 18. Related services + related links */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              خدمات مرتبطة
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-[#070708] leading-tight">
              خدمات مرتبطة بتصميم الموقع
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-[1.9]">
              يحتاج الموقع غالبًا إلى أكثر من تصميم. هذه الخدمات التي يطلبها عملاؤنا مع الموقع:
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {RELATED_SERVICES.map((srv) => (
              <Link
                key={srv.href}
                href={srv.href}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#f6f6f8] hover:bg-[#070708] border border-black/10 hover:border-[#070708] text-sm font-extrabold text-[#070708] hover:text-white transition-colors min-h-[44px]"
              >
                {srv.label}
                <ArrowLeft className="w-3.5 h-3.5 text-[#e11d35]" />
              </Link>
            ))}
          </div>

          <aside className="rounded-2xl border border-black/10 bg-[#f6f6f8] p-6 sm:p-8 space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              روابط ذات صلة
            </p>
            <h2 className="text-xl sm:text-2xl font-black text-[#070708] leading-snug">
              هل تبحث عن خدمة تصميم المواقع بشكل عام؟
            </h2>
            <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
              هذه الصفحة مخصصة للسوق المصري ودليل اختيار شركة تصميم مواقع في مصر. للتعرف على الخدمة
              بشكل شامل راجع صفحة{" "}
              <Link
                href="/تصميم-مواقع-أنترنت/"
                className="font-extrabold text-[#b51226] hover:underline"
              >
                تصميم وتطوير المواقع الإلكترونية
              </Link>
              ، وتصفّح{" "}
              <Link
                href="/سابقة-الاعمال/"
                className="font-extrabold text-[#b51226] hover:underline"
              >
                سابقة أعمال كيان ميديا
              </Link>
              ، واقرأ أيضاً{" "}
              <Link
                href="/كيف-تختار-شركة-تصميم-مواقع؟-دليل-كامل-2026/"
                className="font-extrabold text-[#b51226] hover:underline"
              >
                كيف تختار شركة تصميم مواقع؟ دليل كامل 2026
              </Link>{" "}
              و
              <Link
                href="/أفضل-شركات-تصميم-المواقع-في-مصر/"
                className="font-extrabold text-[#b51226] hover:underline"
              >
                أفضل شركات تصميم المواقع في مصر
              </Link>
              .
            </p>
          </aside>
        </div>
      </section>

      {/* 19. FAQ accordion */}
      <section className="py-14 sm:py-20 bg-[#f6f6f8] border-b border-black/8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-3">
            <p className="text-xs font-extrabold text-[#b51226] flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#b51226]" />
              <BookOpen className="w-4 h-4" />
              أسئلة شائعة
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#070708] leading-tight">
              أسئلة شائعة عن تصميم المواقع
            </h2>
          </div>
          <ServicesFaqAccordion items={EGYPT_FAQS} idPrefix="egypt-web-faq" />
        </div>
      </section>
    </>
  );
}
