-- CreateTable
CREATE TABLE "User" (
    "user_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "background" TEXT NOT NULL,
    "organization" TEXT,
    "mobile" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Blogs" (
    "blog_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "blog_content" TEXT NOT NULL,
    "publish_date" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "score" REAL NOT NULL,
    "tracking_id" INTEGER NOT NULL,
    "reading_time" INTEGER NOT NULL,
    "reviewer" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,
    CONSTRAINT "Blogs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("user_id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Cases" (
    "case_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "case_content" TEXT NOT NULL,
    "publish_date" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "score" REAL NOT NULL,
    "tracking_id" INTEGER NOT NULL,
    "reading_time" INTEGER NOT NULL,
    "reviewer" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,
    CONSTRAINT "Cases_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("user_id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Acts" (
    "act_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "act_content" TEXT NOT NULL,
    "publish_date" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "score" REAL NOT NULL,
    "tracking_id" INTEGER NOT NULL,
    "reading_time" INTEGER NOT NULL,
    "reviewer" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,
    CONSTRAINT "Acts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("user_id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Articles" (
    "article_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "article_content" TEXT NOT NULL,
    "publish_date" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "score" REAL NOT NULL,
    "tracking_id" INTEGER NOT NULL,
    "reading_time" INTEGER NOT NULL,
    "reviewer" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,
    CONSTRAINT "Articles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("user_id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Admin" (
    "admin_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL
);
