// One-off: set category card images
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

const map: Record<string, string> = {
  tracksuits: "/images/categories/tracksuits.jpg",
  suits: "/images/categories/suits.jpg",
  casual: "/images/categories/casual.jpg",
  "two-piece": "/images/categories/two-piece.jpg",
  tops: "/images/categories/tops.jpg",
  pants: "/images/categories/pants.jpg",
  dresses: "/images/categories/tops.jpg",
};

async function main() {
  for (const [slug, image] of Object.entries(map)) {
    const r = await db.category.updateMany({ where: { slug }, data: { image } });
    console.log(r.count ? "✓" : "✗ missing", slug, "→", image);
  }
}

main()
  .then(() => db.$disconnect())
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
