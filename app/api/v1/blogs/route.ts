import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOption } from "@/app/api/auth/[...nextauth]/route";

const prisma = new PrismaClient();

// GET paginated blogs
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = 3;
    const skip = (page - 1) * limit;

    const blogs = await prisma.blogs.findMany({
      where: { status: true },
      select: {
        blog_id: true,
        thumbnail: true, // 🛑 Added thumbnail selection
        Translations: {
          where: { language_code: "en" },
          select: { title: true, content: true },
        },
      },
      skip,
      take: limit,
      orderBy: { publish_date: "asc" },
    });

    const formattedBlogs = blogs.map((blog) => ({
      id: blog.blog_id,
      title: blog.Translations[0]?.title || "Untitled",
      body: blog.Translations[0]?.content || "No content",
      thumbnail: blog.thumbnail, // 🛑 Added thumbnail in response
    }));

    return NextResponse.json(formattedBlogs, { status: 200 });
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return NextResponse.json([], { status: 500 });
  }
}

// POST a new blog and its translation
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOption);
    console.log("This is the session: ", session);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Login first." }, { status: 401 });
    }

    if (session.user.role !== "ADMIN") {
      return NextResponse.json(
        {
          error: "You're not an admin so you can't access this route",
        },
        { status: 403 }
      );
    }

    const body = await request.json();
    console.log("Request Body:", body);

    const {
      publish_date,
      score,
      tracking_id,
      reading_time,
      reviewer,
      user_id,
      thumbnail, // <- added thumbnail here
      translation, // { language_code, title, content }
    } = body;

    // Validate required fields (excluding reviewer)
    if (
      !user_id ||
      !translation?.language_code ||
      !translation?.title ||
      !translation?.content
    ) {
      return NextResponse.json(
        {
          error: true,
          message: "Missing required fields",
        },
        { status: 400 }
      );
    }

    // Create blog and translation together
    const newBlog = await prisma.blogs.create({
      data: {
        publish_date: publish_date ? new Date(publish_date) : new Date(),
        score: score || 0.0,
        tracking_id,
        reading_time: reading_time || 0,
        reviewer: reviewer || "",
        user_id,
        thumbnail:
          thumbnail ||
          "https://res.cloudinary.com/dfxtsaanc/image/upload/v1732276270/cld-sample-4.jpg", // <- added thumbnail field in database
        Translations: {
          create: {
            language_code: translation.language_code,
            title: translation.title,
            content: translation.content, // Should be valid JSON
          },
        },
      },
      include: {
        Translations: true,
      },
    });

    return NextResponse.json(newBlog, { status: 201 });
  } catch (error) {
    console.error("Error processing request:", error);
    return NextResponse.json(
      {
        error: true,
        message: "Failed to create blog",
        details: error instanceof Error ? error.message : error,
      },
      { status: 500 }
    );
  }
}
