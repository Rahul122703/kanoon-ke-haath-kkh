/*
  Warnings:

  - The primary key for the `User` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `createdAt` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `id` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `Post` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `background` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `mobile` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `password` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `state` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "Background" AS ENUM ('PROFESSIONAL', 'STUDENT', 'OTHERS');

-- DropForeignKey
ALTER TABLE "Post" DROP CONSTRAINT "Post_authorId_fkey";

-- DropIndex
DROP INDEX "User_email_key";

-- AlterTable
ALTER TABLE "User" DROP CONSTRAINT "User_pkey",
DROP COLUMN "createdAt",
DROP COLUMN "id",
ADD COLUMN     "background" "Background" NOT NULL,
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "mobile" TEXT NOT NULL,
ADD COLUMN     "organization" TEXT,
ADD COLUMN     "password" TEXT NOT NULL,
ADD COLUMN     "state" TEXT NOT NULL,
ADD COLUMN     "user_id" SERIAL NOT NULL,
ADD CONSTRAINT "User_pkey" PRIMARY KEY ("user_id");

-- DropTable
DROP TABLE "Post";

-- CreateTable
CREATE TABLE "Blogs" (
    "blog_id" SERIAL NOT NULL,
    "blog_content" TEXT NOT NULL,
    "publish_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "score" DOUBLE PRECISION NOT NULL,
    "tracking_id" INTEGER NOT NULL,
    "reading_time" INTEGER NOT NULL,
    "reviewer" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,

    CONSTRAINT "Blogs_pkey" PRIMARY KEY ("blog_id")
);

-- CreateTable
CREATE TABLE "Cases" (
    "case_id" SERIAL NOT NULL,
    "case_content" TEXT NOT NULL,
    "publish_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "score" DOUBLE PRECISION NOT NULL,
    "tracking_id" INTEGER NOT NULL,
    "reading_time" INTEGER NOT NULL,
    "reviewer" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,

    CONSTRAINT "Cases_pkey" PRIMARY KEY ("case_id")
);

-- CreateTable
CREATE TABLE "Acts" (
    "act_id" SERIAL NOT NULL,
    "act_content" TEXT NOT NULL,
    "publish_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "score" DOUBLE PRECISION NOT NULL,
    "tracking_id" INTEGER NOT NULL,
    "reading_time" INTEGER NOT NULL,
    "reviewer" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,

    CONSTRAINT "Acts_pkey" PRIMARY KEY ("act_id")
);

-- CreateTable
CREATE TABLE "Articles" (
    "article_id" SERIAL NOT NULL,
    "article_content" TEXT NOT NULL,
    "publish_date" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "score" DOUBLE PRECISION NOT NULL,
    "tracking_id" INTEGER NOT NULL,
    "reading_time" INTEGER NOT NULL,
    "reviewer" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,

    CONSTRAINT "Articles_pkey" PRIMARY KEY ("article_id")
);

-- CreateTable
CREATE TABLE "Admin" (
    "admin_id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,

    CONSTRAINT "Admin_pkey" PRIMARY KEY ("admin_id")
);

-- AddForeignKey
ALTER TABLE "Blogs" ADD CONSTRAINT "Blogs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Cases" ADD CONSTRAINT "Cases_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Acts" ADD CONSTRAINT "Acts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Articles" ADD CONSTRAINT "Articles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE;
