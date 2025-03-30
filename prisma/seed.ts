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
  //run npx prisma migrate dev for inititalizing new schema then npx prisma db seed for seeding
  //npx prisma migrate reset for resetting if you have the updated schema it also runds the seed file for you  
  try {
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