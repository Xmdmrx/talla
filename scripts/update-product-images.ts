// One-off: point product images to generated line-art placeholders
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const map: Record<string, string[]> = {
  "velvet-tracksuit-burgundy": ["/images/products/velvet-tracksuit-burgundy.svg", "/images/products/velvet-tracksuit-burgundy-detail.svg"],
  "knitted-tracksuit-beige": ["/images/products/knitted-tracksuit-beige.svg", "/images/products/knitted-tracksuit-beige-detail.svg"],
  "wool-blend-suit-charcoal": ["/images/products/wool-blend-suit-charcoal.svg", "/images/products/wool-blend-suit-charcoal-detail.svg"],
  "linen-two-piece-ivory": ["/images/products/linen-two-piece-ivory.svg", "/images/products/linen-two-piece-ivory-detail.svg"],
  "satin-blouse-gold": ["/images/products/satin-blouse-gold.svg", "/images/products/satin-blouse-gold-detail.svg"],
  "wide-leg-pants-black": ["/images/products/wide-leg-pants-black.svg", "/images/products/wide-leg-pants-black-detail.svg"],
  "midi-dress-burgundy": ["/images/products/midi-dress-burgundy.svg", "/images/products/midi-dress-burgundy-detail.svg"],
  "casual-crew-set-olive": ["/images/products/casual-crew-set-olive.svg", "/images/products/casual-crew-set-olive-detail.svg"],
};

async function main() {
  for (const [slug, urls] of Object.entries(map)) {
    const product = await db.product.findUnique({ where: { slug } });
    if (!product) {
      console.log("skip (not found):", slug);
      continue;
    }
    await db.productImage.deleteMany({ where: { productId: product.id } });
    await db.productImage.createMany({
      data: urls.map((url, i) => ({
        productId: product.id,
        url,
        altAr: product.nameAr,
        altEn: product.nameEn,
        sortOrder: i,
      })),
    });
    console.log("✓", slug);
  }
}

main()
  .then(() => db.$disconnect())
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
