import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { authOption } from "@/app/api/auth/[...nextauth]/route"; // Import authOption

export async function POST(req: Request) {
    const session = await getServerSession(authOption);
    console.log("Session data:", session);

    //  Check if user is authenticated
    if (!session || !session.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Ensure user is an admin
    if (session.user.role !== "admin") {
        return NextResponse.json({ error: "Access Denied: Admins only" }, { status: 403 });
    }

    try {
        const requestBody = await req.json(); //  Extract request body safely
        const { title, content } = requestBody;

        if (!title || !content) {
            return NextResponse.json({ error: "Title and content are required" }, { status: 400 });
        }

        const blog = await prisma.blogs.create({
            data: {
                title: String(title),  //  Ensure values are assigned properly
                content: String(content),
                authorId: Number(session.user.user_id), // Store admin ID
            },
        });

        return NextResponse.json({ message: "Blog published successfully", blog }, { status: 201 });
    } catch (error) {
        console.error("Error uploading blog:", error);
        return NextResponse.json({ error: "Failed to publish blog" }, { status: 500 });
    }
}
