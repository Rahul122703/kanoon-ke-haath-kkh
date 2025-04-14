import { PrismaClient } from "@prisma/client";
import { users } from "./data/people";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function hashPasswords(usersData: typeof users) {
    return Promise.all(usersData.map(async user => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
    })));
}

async function main() {
    console.log("Seeding database...");

    try {
        // Delete existing data
        await prisma.blogs.deleteMany(); // Ensure no foreign key issues
        await prisma.user.deleteMany(); 

        // Hash passwords
        const user_data = await hashPasswords(users);
        
        // Insert users
        const createdUsers = await prisma.user.createMany({ data: user_data });
        console.log(`${createdUsers.count} users created.`);

        // Fetch users to get their IDs
        const allUsers = await prisma.user.findMany();

        // Prepare blog data (modify as needed)
        const blogsData = allUsers.map(user => ({
            title: "Sample Blog Post",
            publish_date: new Date(),
            score: Math.random() * 5,
            tracking_id: Math.floor(Math.random() * 1000),
            reading_time: Math.floor(Math.random() * 10) + 5,
            reviewer: user.name,
            user_id: user.user_id, // Ensure user_id exists
            likes: 0,
            status: true,
            views: 0,
        }));

        // Insert blog posts
        const createdBlogs = await prisma.blogs.createMany({ data: blogsData });
        console.log(`${createdBlogs.count} blogs created.`);

    } catch (error) {
        console.error("Error seeding database:", error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
