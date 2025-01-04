import { PrismaClient} from '@prisma/client'
const prisma = new PrismaClient()
const {blogs,acts,cases,articles} = require("./data/data")
const {users,admins} = require("./data/people")

async function main() { 
    try{
      await prisma.user.deleteMany();
      await prisma.blogs.deleteMany();
      await prisma.cases.deleteMany();
      await prisma.acts.deleteMany();
      await prisma.articles.deleteMany();
      await prisma.admin.deleteMany();
      console.log("previous data removed");
      
      await prisma.$executeRaw`ALTER TABLE "User" AUTO_INCREMENT = 1`;
      await prisma.$executeRaw`ALTER TABLE "Blogs" AUTO_INCREMENT = 1`;
      await prisma.$executeRaw`ALTER TABLE "Cases" AUTO_INCREMENT = 1`;
      await prisma.$executeRaw`ALTER TABLE "Acts" AUTO_INCREMENT = 1`;
      await prisma.$executeRaw`ALTER TABLE "Articles" AUTO_INCREMENT = 1`;
      await prisma.$executeRaw`ALTER TABLE "Admin" AUTO_INCREMENT = 1`;
      console.log("Auto-increment sequences reset successfully");

      await prisma.user.createMany({ data: users });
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
