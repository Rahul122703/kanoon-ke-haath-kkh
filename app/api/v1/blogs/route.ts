import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOption } from "@/app/api/auth/[...nextauth]/route";

const prisma = new PrismaClient();


// import { PrismaClient } from "@prisma/client";
// import { NextResponse } from "next/server";

// const prisma = new PrismaClient();

// // GET paginated blogs for infinite scrolling
// export async function GET(req: Request) {
//   try {
//     const { searchParams } = new URL(req.url);
//     const page = parseInt(searchParams.get("page") || "1", 10);
//     const limit = 3;
//     const skip = (page - 1) * limit;

//     const blogs = await prisma.blogs.findMany({
//       where: { status: true },
//       select: {
//         blog_id: true,
//         Translations: {
//           where: { language_code: "en" },
//           select: { title: true, content: true },
//         },
//       },
//       skip,
//       take: limit,
//       orderBy: { publish_date: "asc" },
//     });

//     const formattedBlogs = blogs.map((blog) => ({
//       id: blog.blog_id,
//       title: blog.Translations[0]?.title || "Untitled",
//       body: blog.Translations[0]?.content || "No content",
//     }));

//     return NextResponse.json(formattedBlogs, { status: 200 });
//   } catch (error) {
//     console.error("Error fetching blogs:", error);
//     return NextResponse.json([], { status: 500 });
//   }
// }


// GET & POST Existing APIs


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
    const session = await getServerSession(authOption)
    console.log("This is the session: ", session)
    
    // Parse the request body
    const body = await request.json();

    console.log("Request Body:", body);

    if(!session || !session.user){
      return NextResponse.json(
        { error: "Login first." },
        { status: 400 }
      );
    }

    if(session.user.role != 'ADMIN'){
      return NextResponse.json(
        { error: "You're not an admin so you can't access this route" },
        { status: 400 }
      );
    }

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
        // blog_content,    # We don't have this currently in our schema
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
