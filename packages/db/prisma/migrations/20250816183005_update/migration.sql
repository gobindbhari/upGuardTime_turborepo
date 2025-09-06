/*
  Warnings:

  - You are about to drop the column `region_id` on the `Website_tick` table. All the data in the column will be lost.
  - Added the required column `region_name` to the `Website_tick` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Website_tick" DROP CONSTRAINT "Website_tick_region_id_fkey";

-- AlterTable
ALTER TABLE "public"."Website_tick" DROP COLUMN "region_id",
ADD COLUMN     "region_name" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "public"."Website_tick" ADD CONSTRAINT "Website_tick_region_name_fkey" FOREIGN KEY ("region_name") REFERENCES "public"."Region"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
