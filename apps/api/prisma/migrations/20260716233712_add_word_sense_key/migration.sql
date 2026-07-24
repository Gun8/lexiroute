/*
  Warnings:

  - A unique constraint covering the columns `[wordId,senseKey]` on the table `WordSense` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `senseKey` to the `WordSense` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "WordSense" ADD COLUMN     "senseKey" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "WordSense_wordId_senseKey_key" ON "WordSense"("wordId", "senseKey");
