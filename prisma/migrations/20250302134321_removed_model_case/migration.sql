/*
  Warnings:

  - You are about to drop the `case` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `case` DROP FOREIGN KEY `Case_user_id_fkey`;

-- DropTable
DROP TABLE `case`;
