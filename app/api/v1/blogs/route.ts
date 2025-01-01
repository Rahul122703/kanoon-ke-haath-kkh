import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

// GET all blogs
export async function GET() {
  const blogs = await prisma.blogs.findMany();
  return NextResponse.json(blogs);
}

// POST a new blog
export async function POST(request: Request) {
  const body = await request.json();
  const newBlog = await prisma.blogs.create({
    data: {
      blog_content: body.blog_content,
      publish_date: body.publish_date || new Date(),
      score: body.score || 0.0,
      tracking_id: body.tracking_id,
      reading_time: body.reading_time,
      reviewer: body.reviewer,
      user_id: body.user_id,
    },
  });
  return NextResponse.json(newBlog);
}
