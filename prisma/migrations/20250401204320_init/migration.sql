/*
  Warnings:

  - You are about to drop the column `blog_content` on the `blogs` table. All the data in the column will be lost.
  - You are about to drop the `admin` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `title` to the `Blogs` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `blogs` DROP COLUMN `blog_content`,
    ADD COLUMN `likes` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `status` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `title` VARCHAR(191) NOT NULL,
    ADD COLUMN `views` INTEGER NOT NULL DEFAULT 0;

-- DropTable
DROP TABLE `admin`;

-- CreateTable
CREATE TABLE `Categories` (
    `category_id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `Categories_slug_key`(`slug`),
    PRIMARY KEY (`category_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Tags` (
    `tag_id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `slug` VARCHAR(191) NOT NULL,

    UNIQUE INDEX `Tags_slug_key`(`slug`),
    PRIMARY KEY (`tag_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Translations` (
    `translation_id` INTEGER NOT NULL AUTO_INCREMENT,
    `blog_id` INTEGER NOT NULL,
    `language_code` ENUM('en', 'hi', 'gu', 'bn', 'ta', 'pn') NOT NULL,
    `title` VARCHAR(191) NOT NULL,
    `content` JSON NOT NULL,

    INDEX `Blogs_id_fkey`(`blog_id`),
    PRIMARY KEY (`translation_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Blog_Categories` (
    `blog_category_id` INTEGER NOT NULL AUTO_INCREMENT,
    `blog_id` INTEGER NOT NULL,
    `category_id` INTEGER NOT NULL,

    INDEX `Blogs_id_fkey`(`blog_id`),
    PRIMARY KEY (`blog_category_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Blog_Tags` (
    `blog_tag_id` INTEGER NOT NULL AUTO_INCREMENT,
    `blog_id` INTEGER NOT NULL,
    `tag_id` INTEGER NOT NULL,

    INDEX `Blogs_id_fkey`(`blog_id`),
    PRIMARY KEY (`blog_tag_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Translations` ADD CONSTRAINT `Translations_blog_id_fkey` FOREIGN KEY (`blog_id`) REFERENCES `Blogs`(`blog_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Blog_Categories` ADD CONSTRAINT `Blog_Categories_blog_id_fkey` FOREIGN KEY (`blog_id`) REFERENCES `Blogs`(`blog_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Blog_Categories` ADD CONSTRAINT `Blog_Categories_category_id_fkey` FOREIGN KEY (`category_id`) REFERENCES `Categories`(`category_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Blog_Tags` ADD CONSTRAINT `Blog_Tags_blog_id_fkey` FOREIGN KEY (`blog_id`) REFERENCES `Blogs`(`blog_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Blog_Tags` ADD CONSTRAINT `Blog_Tags_tag_id_fkey` FOREIGN KEY (`tag_id`) REFERENCES `Tags`(`tag_id`) ON DELETE RESTRICT ON UPDATE CASCADE;
