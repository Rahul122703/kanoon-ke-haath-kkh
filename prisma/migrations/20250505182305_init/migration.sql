-- CreateTable
CREATE TABLE `User` (
    `user_id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `role` ENUM('USER', 'ADMIN') NOT NULL DEFAULT 'USER',
    `password` VARCHAR(191) NULL,
    `avatar` VARCHAR(191) NULL,
    `background` ENUM('PROFESSIONAL', 'STUDENT', 'OTHERS') NULL,
    `organization` VARCHAR(191) NULL,
    `state` VARCHAR(191) NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `User_name_key`(`name`),
    UNIQUE INDEX `User_email_key`(`email`),
    PRIMARY KEY (`user_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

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
CREATE TABLE `Blogs` (
    `blog_id` INTEGER NOT NULL AUTO_INCREMENT,
    `status` BOOLEAN NOT NULL DEFAULT true,
    `views` INTEGER NOT NULL DEFAULT 0,
    `likes` INTEGER NOT NULL DEFAULT 0,
    `thumbnail` VARCHAR(191) NOT NULL DEFAULT 'https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg',
    `publish_date` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `score` DOUBLE NOT NULL,
    `tracking_id` INTEGER NOT NULL,
    `reading_time` INTEGER NOT NULL,
    `reviewer` VARCHAR(191) NOT NULL,
    `user_id` INTEGER NOT NULL,

    INDEX `Blogs_user_id_fkey`(`user_id`),
    PRIMARY KEY (`blog_id`)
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
CREATE TABLE `Cases` (
    `case_id` INTEGER NOT NULL AUTO_INCREMENT,
    `case_content` VARCHAR(191) NOT NULL,
    `publish_date` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `score` DOUBLE NOT NULL,
    `tracking_id` INTEGER NOT NULL,
    `reading_time` INTEGER NOT NULL,
    `reviewer` VARCHAR(191) NOT NULL,
    `user_id` INTEGER NOT NULL,

    INDEX `Cases_user_id_fkey`(`user_id`),
    PRIMARY KEY (`case_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Acts` (
    `act_id` INTEGER NOT NULL AUTO_INCREMENT,
    `act_content` VARCHAR(191) NOT NULL,
    `publish_date` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `score` DOUBLE NOT NULL,
    `tracking_id` INTEGER NOT NULL,
    `reading_time` INTEGER NOT NULL,
    `reviewer` VARCHAR(191) NOT NULL,
    `user_id` INTEGER NOT NULL,

    INDEX `Acts_user_id_fkey`(`user_id`),
    PRIMARY KEY (`act_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Articles` (
    `article_id` INTEGER NOT NULL AUTO_INCREMENT,
    `article_content` VARCHAR(191) NOT NULL,
    `publish_date` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `score` DOUBLE NOT NULL,
    `tracking_id` INTEGER NOT NULL,
    `reading_time` INTEGER NOT NULL,
    `reviewer` VARCHAR(191) NOT NULL,
    `user_id` INTEGER NOT NULL,

    INDEX `Articles_user_id_fkey`(`user_id`),
    PRIMARY KEY (`article_id`)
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
ALTER TABLE `Blogs` ADD CONSTRAINT `Blogs_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User`(`user_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Translations` ADD CONSTRAINT `Translations_blog_id_fkey` FOREIGN KEY (`blog_id`) REFERENCES `Blogs`(`blog_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Cases` ADD CONSTRAINT `Cases_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User`(`user_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Acts` ADD CONSTRAINT `Acts_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User`(`user_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Articles` ADD CONSTRAINT `Articles_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `User`(`user_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Blog_Categories` ADD CONSTRAINT `Blog_Categories_blog_id_fkey` FOREIGN KEY (`blog_id`) REFERENCES `Blogs`(`blog_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Blog_Categories` ADD CONSTRAINT `Blog_Categories_category_id_fkey` FOREIGN KEY (`category_id`) REFERENCES `Categories`(`category_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Blog_Tags` ADD CONSTRAINT `Blog_Tags_blog_id_fkey` FOREIGN KEY (`blog_id`) REFERENCES `Blogs`(`blog_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Blog_Tags` ADD CONSTRAINT `Blog_Tags_tag_id_fkey` FOREIGN KEY (`tag_id`) REFERENCES `Tags`(`tag_id`) ON DELETE RESTRICT ON UPDATE CASCADE;
