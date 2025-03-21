const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const { blogs, translations, categories, tags, blogCategories, blogTags } = require("./data/data");
const { users } = require("./data/people");
import { UserType } from "./data/people";
import bcrypt from 'bcrypt';

async function hashPasswords(users: UserType[]) {
  return await Promise.all(
    users.map(async (user: UserType) => {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      return { ...user, password: hashedPassword };
    })
  );
}

async function main() { 
  try {
    await prisma.translations.deleteMany();
    await prisma.blog_Categories.deleteMany();
    await prisma.blog_Tags.deleteMany();
    await prisma.categories.deleteMany();
    await prisma.tags.deleteMany();
    await prisma.cases.deleteMany();
    await prisma.acts.deleteMany();
    await prisma.articles.deleteMany();
    await prisma.blogs.deleteMany();
    await prisma.user.deleteMany();
    console.log("Previous data removed");

    // Reset auto-increment sequences
    await prisma.$executeRaw`ALTER TABLE User AUTO_INCREMENT = 1`;
    await prisma.$executeRaw`ALTER TABLE Blogs AUTO_INCREMENT = 1`;
    await prisma.$executeRaw`ALTER TABLE Cases AUTO_INCREMENT = 1`;
    await prisma.$executeRaw`ALTER TABLE Acts AUTO_INCREMENT = 1`;
    await prisma.$executeRaw`ALTER TABLE Articles AUTO_INCREMENT = 1`;
    await prisma.$executeRaw`ALTER TABLE Translations AUTO_INCREMENT = 1`;
    await prisma.$executeRaw`ALTER TABLE Categories AUTO_INCREMENT = 1`;
    await prisma.$executeRaw`ALTER TABLE Tags AUTO_INCREMENT = 1`;
    await prisma.$executeRaw`ALTER TABLE Blog_Categories AUTO_INCREMENT = 1`;
    await prisma.$executeRaw`ALTER TABLE Blog_Tags AUTO_INCREMENT = 1`;
    console.log("Auto-increment sequences reset successfully");

    const user_data = await hashPasswords(users);
    await prisma.user.createMany({ data: user_data });
    await prisma.blogs.createMany({ data: blogs });
    await prisma.translations.createMany({ data: translations });
    await prisma.categories.createMany({ data: categories });
    await prisma.tags.createMany({ data: tags });
    await prisma.blog_Categories.createMany({ data: blogCategories });
    await prisma.blog_Tags.createMany({ data: blogTags });
    // await prisma.cases.createMany({ data: cases });
    // await prisma.acts.createMany({ data: acts });
    // await prisma.articles.createMany({ data: articles });
    console.log("Data seeded successfully");
  } catch (err) {
    console.error("Seeding failed:", err);
    throw err; // Re-throw to stop execution and show the error in the terminal
  } finally {
    await prisma.$disconnect();
  }
}

main();