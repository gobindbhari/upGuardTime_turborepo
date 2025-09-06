-- DropForeignKey
ALTER TABLE "public"."Website_tick" DROP CONSTRAINT "Website_tick_region_name_fkey";

-- AddForeignKey
ALTER TABLE "public"."Website_tick" ADD CONSTRAINT "Website_tick_region_name_fkey" FOREIGN KEY ("region_name") REFERENCES "public"."Region"("name") ON DELETE RESTRICT ON UPDATE CASCADE;
