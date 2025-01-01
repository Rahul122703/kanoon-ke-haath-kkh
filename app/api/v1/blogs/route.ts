import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

// GET all blogs
export async function GET() {
  const blogs = await prisma.blogs.findMany();

  if (blogs.length === 0) {
    return NextResponse.json({ message: "No data in blogs" });
  }

  return NextResponse.json(blogs);
}

// POST a new blog
export async function POST(request: Request) {
  try {
    // Parse the request body
    const body = await request.json();

    // Log the request body to debug
    console.log("Request Body:", body);

    // Check if body is null or undefined
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: true, message: "No data received or invalid format" },
        { status: 200 }
      );
    }

    // Check if all required fields are provided
    const {
      blog_content,
      publish_date,
      score,
      tracking_id,
      reading_time,
      reviewer,
      user_id,
    } = body;

    if (
      !blog_content ||
      !tracking_id ||
      !reading_time ||
      !reviewer ||
      !user_id
    ) {
      return NextResponse.json(
        { error: true, message: "Missing required fields" },
        { status: 200 }
      );
    }

    // Proceed to create the blog in the database
    const newBlog = await prisma.blogs.create({
      data: {
        blog_content,
        publish_date: publish_date || new Date(),
        score: score || 0.0,
        tracking_id,
        reading_time,
        reviewer,
        user_id,
      },
    });

    return NextResponse.json(newBlog);
  } catch (error) {
    // Log error for debugging
    console.error("Error processing request:", error);

    // Return a detailed error response with a 200 status
    return NextResponse.json(
      {
        error: true,
        message: "Failed to process request",
        details: error || "Unknown error",
      },
      { status: 200 }
    );
  }
}
