// One-off cleanup: remove two-piece category (+ its product) and both collections
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  // 1. delete product in two-piece category (movements first — no cascade on them)
  const products = await db.product.findMany({
    where: { category: { slug: "two-piece" } },
    select: { id: true },
  });
  const m = await db.inventoryMovement.deleteMany({
    where: { variant: { productId: { in: products.map((p) => p.id) } } },
  });
  console.log("deleted movements:", m.count);
  const p = await db.product.deleteMany({ where: { category: { slug: "two-piece" } } });
  console.log("deleted products:", p.count);

  // 2. delete collections (cascades join rows via onDelete: Cascade)
  const c = await db.collection.deleteMany({
    where: { slug: { in: ["winter-2026", "evening-edit"] } },
  });
  console.log("deleted collections:", c.count);

  // 3. delete category
  const cat = await db.category.deleteMany({ where: { slug: "two-piece" } });
  console.log("deleted categories:", cat.count);
}

main()
  .then(() => db.$disconnect())
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
