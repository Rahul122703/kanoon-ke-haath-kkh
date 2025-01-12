import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

// GET a blog by ID
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const blog = await prisma.blogs.findUnique({
    where: { blog_id: parseInt(params.id) },
  });

  if (!blog)
    return NextResponse.json({ error: "Blog not found" }, { status: 404 });
  return NextResponse.json(blog);
}

// PUT (replace) a blog by ID
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const body = await req.json();

  // Ensure the body contains the required fields (e.g., blog_content, reviewer)
  if (!body.blog_content || !body.reviewer) {
    return NextResponse.json(
      { error: "Blog content and reviewer are required" },
      { status: 400 }
    );
  }

  const updatedBlog = await prisma.blogs.update({
    where: { blog_id: parseInt(params.id) },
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

  return NextResponse.json(updatedBlog);
}

// DELETE a blog by ID
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const deletedBlog = await prisma.blogs.delete({
    where: { blog_id: parseInt(params.id) },
  });

  return NextResponse.json(deletedBlog);
}

// PATCH (update) a blog by ID
export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const body = await req.json();
  const updatedBlog = await prisma.blogs.update({
    where: { blog_id: parseInt(params.id) },
    data: body,
  });

  return NextResponse.json(updatedBlog);
}
