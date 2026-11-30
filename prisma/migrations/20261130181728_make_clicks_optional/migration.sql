/*
  Warnings:

  - You are about to alter the column `shortCode` on the `Url` table. The data in that column could be lost. The data in that column will be cast from `Text` to `Char(8)`.
  - A unique constraint covering the columns `[shortCode]` on the table `Url` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "Url" ALTER COLUMN "shortCode" SET DATA TYPE CHAR(8),
ALTER COLUMN "clicks" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Url_shortCode_key" ON "Url"("shortCode");
