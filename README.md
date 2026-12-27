# TALLA — Woman's Wear 🤎

منصة تجارة إلكترونية كاملة لبراند **TALLA** للأزياء النسائية — السوق المصري (عربي RTL / إنجليزي LTR، EGP).

## Tech Stack

- **Next.js 16** (App Router) + React 19 + TypeScript strict
- **Tailwind CSS 4** مع Design Tokens من هوية البراند
- **Prisma 6 + SQLite** للتطوير (جاهز للترحيل إلى PostgreSQL للإنتاج)
- **Zod** للتحقق من المدخلات

## التشغيل

```bash
npm install
npm run db        # prisma db push + seed (بيانات أولية واقعية)
npm run dev       # التطوير على http://localhost:3000
npm run build     # بناء الإنتاج
```

## هيكل المشروع

```
app/[locale]/          الواجهة (ar افتراضي RTL / en LTR)
  page.tsx             الرئيسية (Editorial hero, فئات, وصل حديثًا...)
  shop/                المتجر + فلاتر (فئة/مقاس/لون/سعر/توفر/عروض + ترتيب + صفحات)
  product/[slug]/      صفحة المنتج (معرض صور، اختيار لون×مقاس حسب المخزون، دليل مقاسات)
  collections/         التشكيلات
  cart/                السلة (زائر — localStorage)
  search/              البحث (عربي/إنجليزي/SKU)
  about|contact|...    صفحات المحتوى والسياسات
app/api/               Route handlers
components/            Header, Footer, ProductCard, ProductPurchase, SizeGuide...
lib/
  db.ts                Prisma singleton
  i18n.ts              القواميس (ar/en) — المصدر الوحيد للنصوص
  queries.ts           استعلامات الكتالوج المشتركة
  cart.tsx             سياق السلة (زائر)
  format.ts            تنسيق الأسعار (piasters → EGP)
prisma/
  schema.prisma        Category, Collection, Product, ProductVariant (مخزون مستقل
                       لكل لون×مقاس), SizeChart, InventoryMovement...
  seed.ts              بيانات أولية: 7 فئات، 8 منتجات، ~120 متغيرًا بمخزون
```

## قرارات معمارية مثبتة

1. **الأسعار بـ piasters** (أعداد صحيحة) — لا أخطاء عشرية في المال.
2. **المخزون على مستوى Variant** (لون × مقاس) مع `InventoryMovement` لكل حركة.
3. **Snapshot**: الطلبات (مرحلة 3) ستحفظ الاسم/السعر لحظة الشراء.
4. **PaymentTransactions منفصلة عن Orders** — `MockPaymentProvider` خلف interface قابل للاستبدال ببوابة حقيقية دون لمس منطق الطلبات.
5. **Guest Checkout أولًا** — التسجيل اختياري دائمًا.

## خريطة الطريق

| المرحلة | الحالة |
|---|---|
| 0. الأساس + Design System + DB | ✅ |
| 1. الكتالوج (منتجات/فئات/متغيرات/بحث/فلاتر/دليل مقاسات) | ✅ |
| 2. السلة (دمج الزائر/المسجّل + revalidation) | 🔜 (السلة الأساسية للزائر تعمل) |
| 3. الطلبات + Guest Checkout + الدفع التجريبي + التتبع | 🔜 |
| 4. لوحة التحكم | 🔜 |
| 5. الحسابات | 🔜 |
| 6. شحن/كوبونات/CMS/مراجعات | 🔜 |
| 7. SEO/PWA/تقارير أرباح | 🔜 |

## ملاحظات

- الصور حاليًا placeholder (`public/images/placeholder.svg`) — تُستبدل بصور المنتجات الفعلية من لوحة التحكم (مرحلة 4).
- الدفع **تجريبي بالكامل** — لا يوجد أي تكامل مالي حقيقي.
- رقم الواتساب/البريد مؤقتان في الفوتر — يُداران من الإعدادات لاحقًا.
