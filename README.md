# Kayan Media — Website Redesign (Next.js + Tailwind CSS)

إعادة تصميم وتطوير موقع شركة **كيان ميديا** بهوية معمارية حديثة تعتمد على الأحمر والأسود والأبيض، مع الحفاظ التام على الروابط المؤرشفة الحالية والجاهزية للنشر المباشر عبر **GitHub** و **Vercel**.

## التقنيات المستخدمة
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- Lucide React Icons
- IBM Plex Sans Arabic & Cairo Fonts
- Clean XML Sitemap & Robots & JSON-LD Schema

## حماية الأرشفة والروابط
- يضم ملف `src/data/kayan-seo-routes.json` كامل الروابط الحقيقية المسحوبة من خرائط موقع كيان ميديا الحالية:
  - 35 صفحة رئيسية وخدمية وصفحات أسعار وهبوط
  - 59 مشروعاً في سابقة الأعمال
  - 143 مقالاً في المدونة
- تم استبعاد الصفحات التجريبية المتبقية من قالب الموقع القديم (40 رابطاً) من خريطة الموقع الجديدة.

## التشغيل المحلي
```bash
npm install
npm run dev
```

## بناء الإنتاج
```bash
npm run build
npm start
```
