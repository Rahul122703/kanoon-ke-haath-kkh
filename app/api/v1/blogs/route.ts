import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

// GET paginated blogs for infinite scrolling
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = 3;
    const skip = (page - 1) * limit;

    const blogs = await prisma.blogs.findMany({
      where: { status: true },
      select: {
        blog_id: true,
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
    }));

    return NextResponse.json(formattedBlogs, { status: 200 });
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return NextResponse.json([], { status: 500 });
  }
}

// GET all blog cards
// export async function GET() {
//   try {
//     const blogs = await prisma.blogs.findMany({
//       where: { status: true }, // Fetch only active blogs
//       select: {
//         blog_id: true,
//         publish_date: true,
//         reading_time: true,
//         views: true,
//         likes: true,
//         tracking_id: true,
//         reviewer: true,
//         user: {
//           select: {
//             name: true, // Fetch author's name
//             avatar: true, // Fetch author's avatar if available
//           },
//         },
//         Translations: {
//           where: { language_code: "en" }, // Fetch only English translations
//           select: {
//             title: true,
//             content: true, // Content is stored as JSON, handle it on the frontend
//           },
//         },
//       },
//     });

//     if (blogs.length === 0) {
//       return NextResponse.json({ message: "No blogs found" }, { status: 200 });
//     }

//     // Format response to include required details
//     const formattedBlogs = blogs.map((blog) => ({
//       id: blog.blog_id,
//       title: blog.Translations[0]?.title || "Untitled", // Fallback title
//       description: blog.Translations[0]?.content || "No description", // Assuming `content` has a `short` field
//       publish_date: blog.publish_date,
//       reading_time: blog.reading_time,
//       views: blog.views,
//       likes: blog.likes,
//       reviewer: blog.reviewer,
//       tracking_id: blog.tracking_id,
//       author: {
//         name: blog.user.name,
//         avatar: blog.user.avatar || null,
//       },
//     }));

//     return NextResponse.json(formattedBlogs, { status: 200 });
//   } catch (error) {
//     console.error("Error fetching blogs:", error);
//     return NextResponse.json(
//       { error: true, message: "Failed to fetch blogs", details: error },
//       { status: 500 }
//     );
//   }
// }


// GET & POST Existing APIs


// GET all blogs
// export async function GET() {
//   const blogs = await prisma.blogs.findMany();

//   if (blogs.length === 0) {
//     return NextResponse.json({ message: "No data in blogs" });
//   }

//   return NextResponse.json(blogs);
// }

// POST a new blog
// export async function POST(request: Request) {
//   try {
//     // Parse the request body
//     const body = await request.json();

//     // Log the request body to debug
//     console.log("Request Body:", body);

//     // Check if body is null or undefined
//     if (!body || typeof body !== "object") {
//       return NextResponse.json(
//         { error: true, message: "No data received or invalid format" },
//         { status: 200 }
//       );
//     }

//     // Check if all required fields are provided
//     const {
//       blog_content,
//       publish_date,
//       score,
//       tracking_id,
//       reading_time,
//       reviewer,
//       user_id,
//     } = body;

//     if (
//       !blog_content ||
//       !tracking_id ||
//       !reading_time ||
//       !reviewer ||
//       !user_id
//     ) {
//       return NextResponse.json(
//         { error: true, message: "Missing required fields" },
//         { status: 200 }
//       );
//     }

//     // Proceed to create the blog in the database
//     const newBlog = await prisma.blogs.create({
//       data: {
//         blog_content,
//         publish_date: publish_date || new Date(),
//         score: score || 0.0,
//         tracking_id,
//         reading_time,
//         reviewer,
//         user_id,
//       },
//     });

//     return NextResponse.json(newBlog);
//   } catch (error) {
//     // Log error for debugging
//     console.error("Error processing request:", error);

//     // Return a detailed error response with a 200 status
//     return NextResponse.json(
//       {
//         error: true,
//         message: "Failed to process request",
//         details: error || "Unknown error",
//       },
//       { status: 200 }
//     );
//   }
// }
