import "dotenv/config";
import { prisma } from "../lib/prisma";

async function main() {
  // 1. Clean old data. ORDER MATTERS: delete children before parents,
  //    otherwise foreign keys block the delete (Restrict).
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.productCategory.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.brand.deleteMany();
  await prisma.address.deleteMany();
  await prisma.user.deleteMany();

  // 2. Brands
  const wahl = await prisma.brand.create({ data: { name: "Wahl", slug: "wahl" } });
  const babyliss = await prisma.brand.create({ data: { name: "BaByliss", slug: "babyliss" } });

  // 3. Categories, with a parent -> child tree (self-relation)
  const tools = await prisma.category.create({ data: { name: "Tools", slug: "tools" } });
  const clippers = await prisma.category.create({
    data: { name: "Clippers", slug: "clippers", parentId: tools.id },
  });
  const hairCare = await prisma.category.create({ data: { name: "Hair Care", slug: "hair-care" } });

  // 4. Products with NESTED writes: product + variants + category links
  //    are created in one call (Prisma runs it as one transaction).
  await prisma.product.create({
    data: {
      name: "Magic Clip Cordless Clipper",
      slug: "wahl-magic-clip",
      description: "Cordless fade clipper.",
      brandId: wahl.id,
      variants: {
        create: [
          { sku: "WAHL-MC-BLK", color: "Black", price: 4_800_000, stock: 15 },
          { sku: "WAHL-MC-GLD", color: "Gold", price: 5_200_000, stock: 5 },
        ],
      },
      categories: {
        create: [{ categoryId: tools.id }, { categoryId: clippers.id }],
      },
    },
  });

  await prisma.product.create({
    data: {
      name: "Styling Pomade",
      slug: "babyliss-styling-pomade",
      material: "Water-based",
      brandId: babyliss.id,
      variants: {
        create: [
          { sku: "BAB-POM-100", size: "100ml", price: 450_000, stock: 40 },
          { sku: "BAB-POM-250", size: "250ml", price: 890_000, stock: 25 },
        ],
      },
      categories: { create: [{ categoryId: hairCare.id }] },
    },
  });

  // 5. Users. NOTE: this is NOT a real hash. In the auth lesson we will
  //    hash passwords properly with argon2/bcrypt.
  await prisma.user.create({
    data: {
      email: "admin@example.com",
      passwordHash: "not-a-real-hash",
      fullName: "Store Admin",
      role: "ADMIN",
    },
  });

  const customer = await prisma.user.create({
    data: {
      email: "customer@example.com",
      passwordHash: "not-a-real-hash",
      fullName: "Test Customer",
      addresses: {
        create: {
          fullName: "Test Customer",
          phone: "+1 555 0100",
          country: "US",
          city: "Austin",
          street: "1 Main St",
          postalCode: "73301",
          isDefault: true,
        },
      },
      cart: { create: {} },
    },
  });

  const counts = {
    brands: await prisma.brand.count(),
    categories: await prisma.category.count(),
    products: await prisma.product.count(),
    variants: await prisma.productVariant.count(),
    users: await prisma.user.count(),
  };
  console.log("Seed finished:", counts, "customer id:", customer.id);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
