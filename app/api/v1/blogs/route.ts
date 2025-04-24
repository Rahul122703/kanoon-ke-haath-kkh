import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOption } from "@/app/api/auth/[...nextauth]/route";
import { NextApiRequest, NextApiResponse } from "next";

const prisma = new PrismaClient();

// GET paginated blogs
// export async function GET(request: Request) {
//   try {
//     const { searchParams } = new URL(request.url);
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

export async function GET(req: NextRequest) {

  const { searchParams } = new URL(req.url);
  console.log(searchParams, "This is the query params")
  const page = parseInt(searchParams.get("page") as string) || 1;
  const limit = parseInt(searchParams.get("limit") as string) || 10;
  const skip = (page - 1) * limit;

  console.log(searchParams.get("categories")?.split(','), "This is the categories using split")

  // Parse filter parameters
  const categories = searchParams.get("categories")?.split(',')
    ? Array.isArray(searchParams.get("categories")?.split(',')) 
      ? searchParams.get("categories")?.split(',')
      : [searchParams.get("categories") as string]
    : [];
    
  const years = searchParams.get("yearOfJudgment")
    ? Array.isArray(searchParams.get("yearOfJudgment"))
      ? searchParams.get("yearOfJudgment")
      : [searchParams.get("yearOfJudgment") as string]
    : [];
    
  const courtTypes = searchParams.get("courtType")
    ? Array.isArray(searchParams.get("courtType"))
      ? searchParams.get("courtType")
      : [searchParams.get("courtType") as string]
    : [];
    
  const authors = searchParams.get('author')
    ? Array.isArray(searchParams.get('author'))
      ? searchParams.get('author')
      : [searchParams.get('author') as string]
    : [];

  try {
    // Build where conditions based on filters
    const whereConditions: any = { status: true };
    
    // Filter by categories if specified
    if (categories && categories.length > 0) {
      whereConditions.Blog_Categories = {
        some: {
          category: {
            name: {
              in: categories
            }
          }
        }
      };
    }
    
    // Year filtering requires date range logic
    if (years && years.length > 1) {
      const dateRanges: any[] = [];
      
      years.forEach(year => {
        if (year === '2020-2015') {
          // Special case for range
          dateRanges.push({
            publish_date: {
              gte: new Date('2015-01-01'),
              lte: new Date('2020-12-31')
            }
          });
        } else {
          // Single year
          dateRanges.push({
            publish_date: {
              gte: new Date(`${year}-01-01`),
              lte: new Date(`${year}-12-31`)
            }
          });
        }
      });
      
      if (dateRanges.length > 0) {
        whereConditions.OR = dateRanges;
      }
    }
    
    // Court type and author filters would require additional fields in your schema
    // For example, you might need to add a courtType field to Blogs model
    // or join with another table that contains this information
    
    // For demonstration, let's assume we add these fields to our query if needed
    if (courtTypes && courtTypes.length > 0) {
      // This assumes you've added a courtType field to your Blogs model
      // Adjust according to your actual schema
      whereConditions.courtType = {
        in: courtTypes
      };
    }
    
    if (authors && authors.length > 0) {
      // This assumes different author types are stored in user.role or similar
      whereConditions.user = {
        role: {
          in: authors
        }
      };
    }

    // Query blogs with filters
    const blogs = await prisma.blogs.findMany({
      where: whereConditions,
      include: {
        user: {
          select: {
            name: true,
            avatar: true,
          },
        },
        Translations: {
          where: {
            language_code: 'en', // Default to English
          },
          select: {
            title: true,
            content: true,
          },
        },
        Blog_Categories: {
          include: {
            category: true,
          },
        },
        Blog_Tags: {
          include: {
            category: true, // This is actually the tag relation
          },
        },
      },
      skip,
      take: limit,
      orderBy: {
        publish_date: 'desc',
      },
    });

    console.log(blogs, "This is the blogs")

    // Transform data for frontend
    const transformedBlogs = blogs.map(blog => {
      const translation = blog.Translations[0] || null;
      
      return {
        id: blog.blog_id,
        title: translation?.title || 'Untitled',
        body: translation?.content ? JSON.stringify(translation.content) : '',
        author: blog.user.name,
        authorAvatar: blog.user.avatar,
        publishDate: blog.publish_date,
        categories: blog.Blog_Categories.map(bc => bc.category.name),
        tags: blog.Blog_Tags.map(bt => bt.category.name),
        views: blog.views,
        likes: blog.likes,
      };
    });

    // Get total count for pagination
    const totalCount = await prisma.blogs.count({
      where: whereConditions,
    });

    return NextResponse.json({
      data: transformedBlogs,
      pagination: {
        total: totalCount,
        pages: Math.ceil(totalCount / limit),
        currentPage: page,
        perPage: limit,
        hasMore: page * limit < totalCount,
      },
    });
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return NextResponse.json({ message: "Server error", error: String(error) });
  }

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
