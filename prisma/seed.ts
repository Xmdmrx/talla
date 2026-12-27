import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

// EGP prices stored in piasters (1 EGP = 100)
const egp = (v: number) => Math.round(v * 100);

async function main() {
  console.log("Seeding TALLA…");

  // ── Sizes ──
  const sizeData = [
    { label: "XS", nameAr: "XS", nameEn: "XS", sortOrder: 1 },
    { label: "S", nameAr: "S", nameEn: "S", sortOrder: 2 },
    { label: "M", nameAr: "M", nameEn: "M", sortOrder: 3 },
    { label: "L", nameAr: "L", nameEn: "L", sortOrder: 4 },
    { label: "XL", nameAr: "XL", nameEn: "XL", sortOrder: 5 },
    { label: "XXL", nameAr: "XXL", nameEn: "XXL", sortOrder: 6 },
    { label: "3XL", nameAr: "3XL", nameEn: "3XL", sortOrder: 7 },
  ];
  const sizes: Record<string, { id: string }> = {};
  for (const s of sizeData) {
    sizes[s.label] = await db.size.upsert({
      where: { label: s.label },
      update: {},
      create: s,
    });
  }

  // ── Colors ──
  const colorData = [
    { slug: "burgundy", nameAr: "بورجندي", nameEn: "Burgundy", hex: "#64152F" },
    { slug: "black", nameAr: "أسود", nameEn: "Black", hex: "#1C1C1C" },
    { slug: "beige", nameAr: "بيج", nameEn: "Beige", hex: "#E9DFD0" },
    { slug: "ivory", nameAr: "عاجي", nameEn: "Ivory", hex: "#F8F7F2" },
    { slug: "gold", nameAr: "ذهبي", nameEn: "Gold", hex: "#C6AE87" },
    { slug: "navy", nameAr: "كحلي", nameEn: "Navy", hex: "#1F2A44" },
    { slug: "brown", nameAr: "بني", nameEn: "Brown", hex: "#5C4033" },
    { slug: "olive", nameAr: "زيتي", nameEn: "Olive", hex: "#6B6B3A" },
  ];
  const colors: Record<string, { id: string }> = {};
  for (const c of colorData) {
    colors[c.slug] = await db.color.upsert({
      where: { slug: c.slug },
      update: {},
      create: c,
    });
  }

  // ── Size charts ──
  const tracksuitChart = await db.sizeChart.create({
    data: {
      nameAr: "دليل مقاسات الترنجات",
      nameEn: "Tracksuits Size Guide",
      rows: {
        create: [
          { sizeId: sizes.S.id, chest: 88, waist: 70, hips: 94, shoulder: 38, sleeve: 58, totalLength: 62, pantsLength: 98 },
          { sizeId: sizes.M.id, chest: 94, waist: 76, hips: 100, shoulder: 40, sleeve: 59, totalLength: 64, pantsLength: 100 },
          { sizeId: sizes.L.id, chest: 100, waist: 82, hips: 106, shoulder: 42, sleeve: 60, totalLength: 66, pantsLength: 102 },
          { sizeId: sizes.XL.id, chest: 106, waist: 88, hips: 112, shoulder: 44, sleeve: 61, totalLength: 68, pantsLength: 104 },
          { sizeId: sizes.XXL.id, chest: 112, waist: 94, hips: 118, shoulder: 46, sleeve: 62, totalLength: 70, pantsLength: 106 },
        ],
      },
    },
  });

  const dressesChart = await db.sizeChart.create({
    data: {
      nameAr: "دليل مقاسات الفساتين",
      nameEn: "Dresses Size Guide",
      rows: {
        create: [
          { sizeId: sizes.S.id, chest: 86, waist: 68, hips: 92, totalLength: 135 },
          { sizeId: sizes.M.id, chest: 92, waist: 74, hips: 98, totalLength: 137 },
          { sizeId: sizes.L.id, chest: 98, waist: 80, hips: 104, totalLength: 139 },
          { sizeId: sizes.XL.id, chest: 104, waist: 86, hips: 110, totalLength: 141 },
        ],
      },
    },
  });

  // ── Categories ──
  const catData = [
    { slug: "tracksuits", nameAr: "ترنجات", nameEn: "Tracksuits", chart: tracksuitChart.id, sort: 1 },
    { slug: "suits", nameAr: "سوتس", nameEn: "Suits", chart: null, sort: 2 },
    { slug: "casual", nameAr: "كاجوال", nameEn: "Casual Wear", chart: null, sort: 3 },
    { slug: "two-piece", nameAr: "أطقم قطعتين", nameEn: "Two-Piece Sets", chart: null, sort: 4 },
    { slug: "tops", nameAr: "بلوزات وقمصان", nameEn: "Tops & Shirts", chart: null, sort: 5 },
    { slug: "pants", nameAr: "بناطيل", nameEn: "Pants & Trousers", chart: null, sort: 6 },
    { slug: "dresses", nameAr: "فساتين", nameEn: "Dresses", chart: dressesChart.id, sort: 7 },
  ];
  const cats: Record<string, { id: string }> = {};
  for (const c of catData) {
    cats[c.slug] = await db.category.upsert({
      where: { slug: c.slug },
      update: {},
      create: {
        slug: c.slug,
        nameAr: c.nameAr,
        nameEn: c.nameEn,
        sortOrder: c.sort,
        sizeChartId: c.chart,
      },
    });
  }

  // ── Collections ──
  const winter = await db.collection.upsert({
    where: { slug: "winter-2026" },
    update: {},
    create: {
      slug: "winter-2026",
      nameAr: "مجموعة شتاء ٢٠٢٦",
      nameEn: "Winter 2026",
      descriptionAr: "دفء وأناقة لشتاء مختلف.",
      descriptionEn: "Warmth and elegance for a different winter.",
      isActive: true,
      sortOrder: 1,
    },
  });
  const evening = await db.collection.upsert({
    where: { slug: "evening-edit" },
    update: {},
    create: {
      slug: "evening-edit",
      nameAr: "إطلالات السهرة",
      nameEn: "Evening Edit",
      descriptionAr: "قطع مختارة لليالي الخاصة.",
      descriptionEn: "Selected pieces for special nights.",
      isActive: true,
      sortOrder: 2,
    },
  });

  // ── Products ──
  type P = {
    slug: string; nameAr: string; nameEn: string; cat: string;
    price: number; sale?: number; descAr: string; descEn: string;
    colors: string[]; sizes: string[]; stock?: Record<string, number>;
    featured?: boolean; isNew?: boolean; isBest?: boolean;
    collections?: string[]; chart?: string;
  };
  const products: P[] = [
    {
      slug: "velvet-tracksuit-burgundy", nameAr: "ترنج مخمل بورجندي", nameEn: "Velvet Tracksuit — Burgundy",
      cat: "tracksuits", price: 1450, sale: 1190,
      descAr: "طقم ترنج مخمل فاخر بلون البورجندي الملكي، بطانة قطنية دافئة وقَصّة عصرية تناسب الخروج والبيت. سحّاب معدني عالي الجودة وجيوب جانبية.",
      descEn: "A luxurious velvet tracksuit in royal burgundy with a warm cotton lining and a modern cut for home and outings. Premium metal zipper and side pockets.",
      colors: ["burgundy", "black", "beige"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      featured: true, isNew: true, isBest: true, collections: ["winter-2026"], chart: tracksuitChart.id,
    },
    {
      slug: "knitted-tracksuit-beige", nameAr: "ترنج تريكو بيج", nameEn: "Knitted Tracksuit — Beige",
      cat: "tracksuits", price: 1290,
      descAr: "ترنج تريكو ناعم بلون البيج الهادئ، ملمس حريري وثبات ممتاز بعد الغسيل. مثالي لإطلالة يومية أنيقة.",
      descEn: "Soft knitted tracksuit in calm beige, silky touch and excellent shape retention after washing. Perfect for an elegant everyday look.",
      colors: ["beige", "ivory", "brown"],
      sizes: ["S", "M", "L", "XL"],
      isNew: true, collections: ["winter-2026"], chart: tracksuitChart.id,
    },
    {
      slug: "wool-blend-suit-charcoal", nameAr: "سوت صوف كلاسيك", nameEn: "Wool-Blend Classic Suit",
      cat: "suits", price: 2290, sale: 1890,
      descAr: "سوت بليزر وبنطلون من خليط الصوف، قَصّة مستقيمة أنيقة تمنح إطلالة رسمية بلمسة أنثوية. مبطن بالكامل.",
      descEn: "Blazer-and-trousers suit in a wool blend with an elegant straight cut for a feminine formal look. Fully lined.",
      colors: ["black", "burgundy", "navy"],
      sizes: ["S", "M", "L", "XL"],
      featured: true, isBest: true, collections: ["evening-edit"],
    },
    {
      slug: "linen-two-piece-ivory", nameAr: "طقم قطعتين كتان عاجي", nameEn: "Linen Two-Piece — Ivory",
      cat: "two-piece", price: 990,
      descAr: "طقم من قطعتين بقماش الكتان الطبيعي، قميص واسع وبنطلون بحزام مطاطي مريح. خيار مثالي للصيف.",
      descEn: "Two-piece set in natural linen with a relaxed shirt and comfortable elastic-waist trousers. A perfect summer choice.",
      colors: ["ivory", "beige", "olive"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      isNew: true,
    },
    {
      slug: "satin-blouse-gold", nameAr: "بلوزة ساتان ذهبية", nameEn: "Satin Blouse — Gold",
      cat: "tops", price: 650, sale: 520,
      descAr: "بلوزة ساتان بلمعة راقية ولون ذهبي شامبين، تنسدل بانسيابية وتناسب مناسبات النهار والليل.",
      descEn: "Satin blouse with a refined sheen in champagne gold, drapes beautifully for day and night occasions.",
      colors: ["gold", "ivory", "black"],
      sizes: ["S", "M", "L", "XL"],
      isBest: true,
    },
    {
      slug: "wide-leg-pants-black", nameAr: "بنطلون واسع أسود", nameEn: "Wide-Leg Trousers — Black",
      cat: "pants", price: 780,
      descAr: "بنطلون واسع بخصر عالٍ يطيل القامة وينحف الظل، قماش ثابت لا يشف.",
      descEn: "High-waisted wide-leg trousers that elongate the silhouette, in a sturdy non-sheer fabric.",
      colors: ["black", "beige", "navy"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      isBest: true,
    },
    {
      slug: "midi-dress-burgundy", nameAr: "فستان ميدلي بورجندي", nameEn: "Midi Dress — Burgundy",
      cat: "dresses", price: 1350,
      descAr: "فستان ميدلي بلون البورجندي بتفاصيل كسرات عند الخصر، يبرز أنوثتك في كل مناسبة.",
      descEn: "Burgundy midi dress with pleated waist details that highlight your femininity on every occasion.",
      colors: ["burgundy", "black"],
      sizes: ["S", "M", "L", "XL"],
      featured: true, isNew: true, chart: dressesChart.id,
    },
    {
      slug: "casual-crew-set-olive", nameAr: "طقم كاجوال زيتي", nameEn: "Casual Crew Set — Olive",
      cat: "casual", price: 850, sale: 690,
      descAr: "طقم كاجوال من قطعتين بلون الزيتي الهادئ، قماش قطني مبطن بشعر بسيط لراحة كاملة.",
      descEn: "Two-piece casual set in calm olive, brushed cotton fabric for complete comfort.",
      colors: ["olive", "beige", "brown"],
      sizes: ["S", "M", "L", "XL", "XXL"],
      isNew: true,
    },
  ];

  const placeholder = "/images/placeholder.svg";

  for (const p of products) {
    const created = await db.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        nameAr: p.nameAr,
        nameEn: p.nameEn,
        descriptionAr: p.descAr,
        descriptionEn: p.descEn,
        shortDescAr: p.descAr.slice(0, 90) + "…",
        shortDescEn: p.descEn.slice(0, 90) + "…",
        priceRegular: egp(p.price),
        priceSale: p.sale ? egp(p.sale) : null,
        costPurchase: egp(Math.round(p.price * 0.45)),
        sku: "TAL-" + p.slug.toUpperCase().replace(/-/g, "").slice(0, 10),
        materialAr: "أقمشة مستوردة عالية الجودة",
        materialEn: "Premium imported fabrics",
        careAr: "غسيل بارد على الجانب، كي على حرارة منخفضة",
        careEn: "Cold gentle wash, iron on low heat",
        status: "ACTIVE",
        isFeatured: !!p.featured,
        isNewArrival: !!p.isNew,
        isBestSeller: !!p.isBest,
        categoryId: cats[p.cat].id,
        sizeChartId: p.chart ?? null,
        collections: {
          create: (p.collections ?? []).map((c, i) => ({
            collectionId: c === "winter-2026" ? winter.id : evening.id,
            sortOrder: i,
          })),
        },
        images: {
          create: [
            { url: placeholder, altAr: p.nameAr, altEn: p.nameEn, sortOrder: 0 },
            { url: placeholder, altAr: p.nameAr + " — تفاصيل", altEn: p.nameEn + " — details", sortOrder: 1 },
          ],
        },
      },
    });

    // Variants with pseudo-random but deterministic stock
    let i = 0;
    for (const cSlug of p.colors) {
      for (const sLabel of p.sizes) {
        i++;
        const stock = ((i * 7) % 9) + (i % 3 === 0 ? 0 : 2); // 0..10 deterministic
        await db.productVariant.upsert({
          where: { sku: `${created.sku}-${cSlug.toUpperCase().slice(0, 3)}-${sLabel}` },
          update: {},
          create: {
            productId: created.id,
            colorId: colors[cSlug].id,
            sizeId: sizes[sLabel].id,
            sku: `${created.sku}-${cSlug.toUpperCase().slice(0, 3)}-${sLabel}`,
            stock,
            movements: { create: { delta: stock, reason: "SEED", note: "Initial stock" } },
          },
        });
      }
    }
  }

  console.log("✔ Seed complete: 8 products, variants with independent stock.");
}

main()
  .then(() => db.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
