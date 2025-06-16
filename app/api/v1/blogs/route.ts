import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOption } from "@/lib/auth";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") as string) || 1;
  const limit = parseInt(searchParams.get("limit") as string) || 3;
  const skip = (page - 1) * limit;

  // Parse filter parameters
  const categories = searchParams.get("categories")?.split(",")
    ? Array.isArray(searchParams.get("categories")?.split(","))
      ? searchParams.get("categories")?.split(",")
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

  const authors = searchParams.get("author")
    ? Array.isArray(searchParams.get("author"))
      ? searchParams.get("author")
      : [searchParams.get("author") as string]
    : [];

  // Parse sortBy parameter
  const sortBy = searchParams.get("sortBy");

  try {
    // Build where conditions based on filters
    const whereConditions: any = { status: true };

    // Filter by categories if specified
    if (categories && categories.length > 0) {
      whereConditions.Blog_Categories = {
        some: {
          category: {
            name: {
              in: categories,
            },
          },
        },
      };
    }

    // Year filtering requires date range logic
    if (years && years.length > 1) {
      const dateRanges: any[] = [];

      years.forEach((year) => {
        if (year === "2020-2015") {
          // Special case for range
          dateRanges.push({
            publish_date: {
              gte: new Date("2015-01-01"),
              lte: new Date("2020-12-31"),
            },
          });
        } else {
          // Single year
          dateRanges.push({
            publish_date: {
              gte: new Date(`${year}-01-01`),
              lte: new Date(`${year}-12-31`),
            },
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
        in: courtTypes,
      };
    }

    if (authors && authors.length > 0) {
      // This assumes different author types are stored in user.role or similar
      whereConditions.user = {
        role: {
          in: authors,
        },
      };
    }

    // Determine sort order based on sortBy parameter
    let orderBy: any = {
      publish_date: "desc", // Default: newest first
    };

    if (sortBy) {
      switch (sortBy) {
        case "Newest First":
          orderBy = {
            publish_date: "desc",
          };
          break;
        case "Oldest First":
          orderBy = {
            publish_date: "asc",
          };
          break;
        default:
          // Keep default sorting if unrecognized sortBy value
          orderBy = {
            publish_date: "desc",
          };
      }
    }

    // Query blogs with filters
    const blogs = await prisma.blogs.findMany({
      where: whereConditions,
      select: {
        blog_id: true,
        publish_date: true,
        views: true,
        likes: true,
        thumbnail: true,
        user: {
          select: {
            name: true,
            avatar: true,
          },
        },
        Translations: {
          where: {
            language_code: "en",
          },
          select: {
            title: true,
            content: true,
          },
        },
        Blog_Categories: {
          select: {
            category: {
              select: {
                name: true,
              },
            },
          },
        },
        Blog_Tags: {
          select: {
            category: {
              select: {
                name: true,
              },
            },
          },
        },
      },
      skip,
      take: limit,
      orderBy, // Use dynamic orderBy based on sortBy parameter
    });

    // Transform data for frontend
    const transformedBlogs = blogs.map((blog) => {
      const translation = blog.Translations[0] || null;

      return {
        id: blog.blog_id,
        title: translation?.title || "Untitled",
        body: translation?.content ? JSON.stringify(translation.content) : "",
        author: blog.user.name,
        authorAvatar: blog.user.avatar,
        publishDate: blog.publish_date,
        categories: blog.Blog_Categories.map((bc) => bc.category.name),
        tags: blog.Blog_Tags.map((bt) => bt.category.name),
        views: blog.views,
        likes: blog.likes,
        thumbnail: blog.thumbnail,
      };
    });

    // Get total count for pagination
    const totalCount = await prisma.blogs.count({
      where: whereConditions,
    });
    console.log("Total count:", totalCount);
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
    console.log("Error fetching blogs:", error);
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

// POST a new blog and its translation
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOption);

    // Parse the request body
    const body = await request.json();

    if (!session || !session.user) {
      return NextResponse.json({ error: "Login first." }, { status: 401 });
    }

    if (session.user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "You're not an admin so you can't access this route" },
        { status: 400 }
      );
    }

    // Check if body is null or undefined
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: true, message: "No data received or invalid format" },
        { status: 200 }
      );
    }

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
    console.log("translation.content");
    console.log(translation.content);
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
