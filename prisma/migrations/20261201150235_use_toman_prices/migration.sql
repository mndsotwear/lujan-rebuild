/*
  Warnings:

  - You are about to drop the column `unitPriceCents` on the `order_items` table. All the data in the column will be lost.
  - You are about to drop the column `currency` on the `orders` table. All the data in the column will be lost.
  - You are about to drop the column `totalCents` on the `orders` table. All the data in the column will be lost.
  - You are about to drop the column `priceCents` on the `product_variants` table. All the data in the column will be lost.
  - Added the required column `unitPrice` to the `order_items` table without a default value. This is not possible if the table is not empty.
  - Added the required column `subtotal` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `total` to the `orders` table without a default value. This is not possible if the table is not empty.
  - Added the required column `price` to the `product_variants` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "order_items" DROP COLUMN "unitPriceCents",
ADD COLUMN     "unitPrice" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "orders" DROP COLUMN "currency",
DROP COLUMN "totalCents",
ADD COLUMN     "shippingFee" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "subtotal" INTEGER NOT NULL,
ADD COLUMN     "total" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "product_variants" DROP COLUMN "priceCents",
ADD COLUMN     "price" INTEGER NOT NULL;
