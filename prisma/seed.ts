const { PrismaClient} = require('@prisma/client')
const prisma = new PrismaClient()
const {blogs,acts,cases,articles} = require("./data/data")
const {users,admins} = require("./data/people")
import {UserType} from "./data/people"
import bcrypt from 'bcrypt';

async function hashPasswords(users:UserType[]) {
  return await Promise.all(
    users.map(async (users:UserType) => {
      const hashedPassword = await bcrypt.hash(users.password, 10); // Hash the password
      return {
        ...users,
        password: hashedPassword, // Replace the plaintext password with the hashed one
      };
    })
  );
}

async function main() { 
    try{
      await prisma.blogs.deleteMany();
      await prisma.cases.deleteMany();
      await prisma.acts.deleteMany();
      await prisma.articles.deleteMany();
      await prisma.admin.deleteMany();
      await prisma.user.deleteMany();
      console.log("previous data removed");
      
      await prisma.$executeRaw`ALTER TABLE User AUTO_INCREMENT = 1`;
      await prisma.$executeRaw`ALTER TABLE Blogs AUTO_INCREMENT = 1`;
      await prisma.$executeRaw`ALTER TABLE Cases AUTO_INCREMENT = 1`;
      await prisma.$executeRaw`ALTER TABLE Acts AUTO_INCREMENT = 1`;
      await prisma.$executeRaw`ALTER TABLE Articles AUTO_INCREMENT = 1`;
      await prisma.$executeRaw`ALTER TABLE Admin AUTO_INCREMENT = 1`;
      console.log("Auto-increment sequences reset successfully");

      const user_data = await hashPasswords(users);
      await prisma.user.createMany({ data: user_data });
      await prisma.admin.createMany({ data: admins });
      await prisma.blogs.createMany({ data: blogs });
      await prisma.cases.createMany({ data: cases });
      await prisma.acts.createMany({ data: acts });
      await prisma.articles.createMany({ data: articles });
      console.log("data seeded successfully");
    }
    catch(err){
      console.log(err);
    }
    finally{
      await prisma.$disconnect;
    }
}

main();
