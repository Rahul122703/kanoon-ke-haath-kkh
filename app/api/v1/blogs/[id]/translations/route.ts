import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request, context: { params: { id: string } }) {
  try {
    const { id } = context.params;
    const blogId = parseInt(id);

    if (isNaN(blogId)) {
      return new Response(JSON.stringify({ error: "Invalid blog ID" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const body = await req.json();
    const { language_code, title, content } = body;

    // Check blog existence
    const existingBlog = await prisma.blogs.findUnique({
      where: { blog_id: blogId },
    });

    if (!existingBlog) {
      return new Response(JSON.stringify({ error: "Blog not found" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    // ✅ Store content as a JSON array inside one column
    const newTranslation = await prisma.translations.create({
      data: {
        language_code,
        title,
        blog: { connect: { blog_id: blogId } },
        content, // content is expected to be an array like shown in your goal
      },
    });

    return new Response(JSON.stringify(newTranslation), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("[TRANSLATION_POST_ERROR]", error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
