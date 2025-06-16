import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

const languageMap: { [key: string]: string } = {
  en: "english",
  hi: "hindi",
  gu: "gujarati",
  bn: "bengali",
  ta: "tamil",
  pn: "punjabi",
};

export async function GET(req: Request, context: { params: { id: string } }) {
  const { searchParams } = new URL(req.url);
  const requestedLang = searchParams.get("lang") || "en"; // default to English
  console.log("requestedLang");
  console.log(requestedLang);
  const { id } = await context.params;

  try {
    const blog = await prisma.blogs.findUnique({
      where: { blog_id: parseInt(id) },
      select: {
        blog_id: true,
        publish_date: true,
        views: true,
        likes: true,
        thumbnail: true,
        reviewer: true,
        reading_time: true,
        user: {
          select: {
            name: true,
            avatar: true,
            background: true,
          },
        },
        Translations: {
          select: {
            language_code: true,
            title: true,
            content: true,
          },
        },
        Blog_Categories: {
          select: {
            category: {
              select: { name: true },
            },
          },
        },
        Blog_Tags: {
          select: {
            category: {
              select: { name: true },
            },
          },
        },
      },
    });

    if (!blog) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }

    // ✅ Dynamically select translation by requested language
    const translation =
      blog.Translations.find((t) => t.language_code === requestedLang) || null;

    // ✅ Show full list of available languages in readable format
    const languages = blog.Translations.map(
      (t) => languageMap[t.language_code] || t.language_code
    );

    const formattedBlog = {
      id: blog.blog_id,
      title: translation?.title || "Untitled",
      body: translation?.content ? JSON.stringify(translation.content) : "",
      author: blog.user.name,
      authorAvatar: blog.user.avatar,
      designation: blog.user.background || "",
      publishDate: blog.publish_date,
      reviewer: blog.reviewer,
      readingTime: blog.reading_time,
      categories: blog.Blog_Categories.map((bc) => bc.category.name),
      tags: blog.Blog_Tags.map((bt) => bt.category.name),
      views: blog.views,
      likes: blog.likes,
      thumbnail: blog.thumbnail,
      languages: languages,
      currentLanguage: languageMap[requestedLang] || requestedLang,
    };

    return NextResponse.json(formattedBlog, { status: 200 });
  } catch (error) {
    console.error("Error fetching blog:", error);
    return NextResponse.json(
      {
        error: true,
        message: "Failed to fetch blog",
        details: error instanceof Error ? error.message : error,
      },
      { status: 500 }
    );
  }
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
