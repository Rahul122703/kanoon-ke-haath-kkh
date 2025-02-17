/*
  Warnings:

  - You are about to drop the `Case` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[email]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE `Case` DROP FOREIGN KEY `Case_user_id_fkey`;

-- DropTable
DROP TABLE `Case`;

-- CreateIndex
CREATE UNIQUE INDEX `User_email_key` ON `User`(`email`);
