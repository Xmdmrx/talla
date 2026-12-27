import { db } from "@/lib/db";
import type { Prisma } from "@prisma/client";

export type ShopSearchParams = {
  category?: string;
  size?: string;
  color?: string;
  min?: string;
  max?: string;
  inStock?: string;
  sale?: string;
  sort?: string;
  q?: string;
  collection?: string;
  page?: string;
};

const PAGE_SIZE = 12;

export function buildProductWhere(sp: ShopSearchParams): Prisma.ProductWhereInput {
  const where: Prisma.ProductWhereInput = {
    status: "ACTIVE",
    deletedAt: null,
  };

  if (sp.category) where.category = { slug: sp.category };
  if (sp.collection) where.collections = { some: { collection: { slug: sp.collection } } };
  if (sp.sale === "1") where.priceSale = { not: null };

  if (sp.q) {
    where.OR = [
      { nameAr: { contains: sp.q } },
      { nameEn: { contains: sp.q } },
      { descriptionAr: { contains: sp.q } },
      { descriptionEn: { contains: sp.q } },
      { sku: { contains: sp.q } },
    ];
  }

  // price in EGP entered by user → convert to piasters
  const priceFilter: Prisma.IntNullableFilter = {};
  if (sp.min && !isNaN(+sp.min)) priceFilter.gte = Math.round(+sp.min * 100);
  if (sp.max && !isNaN(+sp.max)) priceFilter.lte = Math.round(+sp.max * 100);
  if (priceFilter.gte !== undefined || priceFilter.lte !== undefined) {
    where.OR = [
      // effective price = sale if present else regular
      { AND: [{ priceSale: { not: null } }, { priceSale: priceFilter }] },
      { AND: [{ priceSale: null }, { priceRegular: priceFilter }] },
    ].filter(Boolean) as Prisma.ProductWhereInput[];
  }

  if (sp.size || sp.color || sp.inStock === "1") {
    where.variants = {
      some: {
        isActive: true,
        ...(sp.size ? { size: { label: sp.size } } : {}),
        ...(sp.color ? { color: { slug: sp.color } } : {}),
        ...(sp.inStock === "1" ? { stock: { gt: 0 } } : {}),
      },
    };
  }

  return where;
}

export function productOrderBy(sort?: string): Prisma.ProductOrderByWithRelationInput {
  switch (sort) {
    case "price_asc":
      return { priceSale: { sort: "asc", nulls: "last" } };
    case "price_desc":
      return { priceRegular: "desc" };
    case "best":
      return { isBestSeller: "desc" };
    default:
      return { createdAt: "desc" };
  }
}

export async function getShopPage(sp: ShopSearchParams) {
  const where = buildProductWhere(sp);
  const page = Math.max(1, parseInt(sp.page ?? "1") || 1);

  const [items, total] = await Promise.all([
    db.product.findMany({
      where,
      orderBy: productOrderBy(sp.sort),
      include: {
        category: true,
        images: { orderBy: { sortOrder: "asc" }, take: 1 },
      },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    db.product.count({ where }),
  ]);

  return { items, total, page, pageCount: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export async function getProductBySlug(slug: string) {
  return db.product.findFirst({
    where: { slug, status: "ACTIVE", deletedAt: null },
    include: {
      category: true,
      sizeChart: { include: { rows: { include: { size: true } } } },
      collections: { include: { collection: true } },
      images: { orderBy: { sortOrder: "asc" } },
      variants: {
        where: { isActive: true },
        include: { color: true, size: true },
        orderBy: [{ colorId: "asc" }, { sizeId: "asc" }],
      },
    },
  });
}

export async function getRelatedProducts(productId: string, categoryId: string, take = 4) {
  return db.product.findMany({
    where: { categoryId, status: "ACTIVE", id: { not: productId } },
    include: { images: { orderBy: { sortOrder: "asc" }, take: 1 } },
    take,
    orderBy: { createdAt: "desc" },
  });
}
