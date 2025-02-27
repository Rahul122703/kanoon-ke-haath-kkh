/*
  Warnings:

  - You are about to drop the column `is_email_verified` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `is_mobile_verified` on the `user` table. All the data in the column will be lost.
  - You are about to drop the column `mobile` on the `user` table. All the data in the column will be lost.
  - You are about to drop the `otp` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterTable
ALTER TABLE `user` DROP COLUMN `is_email_verified`,
    DROP COLUMN `is_mobile_verified`,
    DROP COLUMN `mobile`;

-- DropTable
DROP TABLE `otp`;

-- CreateTable
CREATE TABLE `Case` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `case_content` VARCHAR(191) NOT NULL,
    `tracking_id` VARCHAR(191) NOT NULL,
    `reading_time` INTEGER NOT NULL,
    `reviewer` VARCHAR(191) NOT NULL,
    `user_id` INTEGER NOT NULL,
    `score` INTEGER NOT NULL,

    INDEX `Case_user_id_fkey`(`user_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Case` ADD CONSTRAINT `Case_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User`(`user_id`) ON DELETE RESTRICT ON UPDATE CASCADE;
