import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request, context: { params: { id: string } }) {
  try {
    const { params } = await context;
    const blogId = parseInt(params.id);

    if (isNaN(blogId)) {
      return new Response(JSON.stringify({ error: "Invalid blog ID" }), {
        status: 400,
      });
    }

    const body = await req.json();
    const { language_code, title, content } = body;

    const existingBlog = await prisma.blogs.findUnique({
      where: { blog_id: blogId },
    });

    if (!existingBlog) {
      return new Response(JSON.stringify({ error: "Blog not found" }), {
        status: 404,
      });
    }

    const newTranslation = await prisma.translations.create({
      data: {
        language_code,
        title,
        blog: { connect: { blog_id: blogId } },
        content: {
          createMany: {
            data: content.map((c: any) => ({
              chapter: parseInt(c.chapter),
              content: c.content,
            })),
          },
        },
      },
    });

    return new Response(JSON.stringify(newTranslation), { status: 201 });
  } catch (error) {
    console.error("[TRANSLATION_POST_ERROR]", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
