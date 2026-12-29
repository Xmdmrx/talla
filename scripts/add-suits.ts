// One-off: add 4 suit products with real photos and random prices
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const egp = (v: number) => Math.round(v * 100);

async function main() {
  const suitsCat = await db.category.findUnique({ where: { slug: "suits" } });
  if (!suitsCat) throw new Error("suits category missing");

  const sizes = ["S", "M", "L", "XL"];
  const sizeRows = await db.size.findMany({ where: { label: { in: sizes } } });
  const colorRows = await db.color.findMany({
    where: { slug: { in: ["black", "beige", "navy", "ivory", "burgundy"] } },
  });
  const colorBy = Object.fromEntries(colorRows.map((c) => [c.slug, c]));
  const sizeBy = Object.fromEntries(sizeRows.map((s) => [s.label, s]));

  type Suit = {
    slug: string; sku: string; nameAr: string; nameEn: string;
    price: number; sale?: number; image: string;
    colors: string[]; descAr: string; descEn: string;
  };

  const suits: Suit[] = [
    {
      slug: "pinstripe-suit-navy", sku: "TAL-ST002",
      nameAr: "سوت كحلي منقّط", nameEn: "Pinstripe Suit — Navy",
      price: 2350, image: "/images/products/suit-beige.jpg",
      colors: ["navy", "black"],
      descAr: "سوت كحلي منقّط ببليزر واسع وبنطلون بالي شرود، إطلالة عمل ورسمية بلمسة عصرية.",
      descEn: "Navy pinstripe suit with an oversized blazer and wide-leg trousers — a modern formal look.",
    },
    {
      slug: "plaid-suit-gray", sku: "TAL-ST003",
      nameAr: "سوت رمادي كلاسيك", nameEn: "Plaid Suit — Gray",
      price: 1890, sale: 1590, image: "/images/products/suit-gray-plaid.jpg",
      colors: ["beige", "black"],
      descAr: "سوت رمادي بطبعة كلاسيك وتفاصيل أزرار ذهبية، قَصّة مضبوطة تناسب المناسبات والعمل.",
      descEn: "Gray plaid suit with gold-button details and a tailored cut for work and occasions.",
    },
    {
      slug: "classic-suit-black", sku: "TAL-ST004",
      nameAr: "سوت أسود كلاسيك", nameEn: "Classic Suit — Black",
      price: 2150, image: "/images/products/suit-black.jpg",
      colors: ["black", "burgundy"],
      descAr: "سوت أسود ببليزر بأنسجة لامعة على الياقة وبنطلون مستقيم — أساسي في كل دولاب.",
      descEn: "Black suit with satin-collar blazer and straight trousers — a wardrobe essential.",
    },
    {
      slug: "elegant-suit-ivory", sku: "TAL-ST005",
      nameAr: "سوت أبيض أنيق", nameEn: "Elegant Suit — Ivory",
      price: 1990, image: "/images/products/suit-white.jpg",
      colors: ["ivory", "beige"],
      descAr: "سوت أبيض بقَصّة مستقيمة وأنيقة، خيار مثالي للمناسبات النهارية والعمل.",
      descEn: "Ivory suit with a clean, elegant cut — perfect for daytime occasions and work.",
    },
  ];

  let i = 0;
  for (const s of suits) {
    i++;
    const product = await db.product.upsert({
      where: { slug: s.slug },
      update: {},
      create: {
        slug: s.slug,
        nameAr: s.nameAr,
        nameEn: s.nameEn,
        descriptionAr: s.descAr,
        descriptionEn: s.descEn,
        shortDescAr: s.descAr,
        shortDescEn: s.descEn,
        priceRegular: egp(s.price),
        priceSale: s.sale ? egp(s.sale) : null,
        costPurchase: egp(Math.round(s.price * 0.45)),
        sku: s.sku,
        materialAr: "أقمشة مستوردة عالية الجودة",
        materialEn: "Premium imported fabrics",
        careAr: "غسيل بارد على الجانب، كي على حرارة منخفضة",
        careEn: "Cold gentle wash, iron on low heat",
        status: "ACTIVE",
        categoryId: suitsCat.id,
        images: {
          create: [
            { url: s.image, altAr: s.nameAr, altEn: s.nameEn, sortOrder: 0 },
          ],
        },
      },
    });

    for (const cSlug of s.colors) {
      for (const label of sizes) {
        i++;
        const stock = ((i * 5) % 8) + 1;
        await db.productVariant.upsert({
          where: { sku: `${s.sku}-${cSlug.toUpperCase().slice(0, 3)}-${label}` },
          update: {},
          create: {
            productId: product.id,
            colorId: colorBy[cSlug].id,
            sizeId: sizeBy[label].id,
            sku: `${s.sku}-${cSlug.toUpperCase().slice(0, 3)}-${label}`,
            stock,
            movements: { create: { delta: stock, reason: "SEED", note: "Initial stock" } },
          },
        });
      }
    }
    console.log("✓", s.slug);
  }
}

main()
  .then(() => db.$disconnect())
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
