import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma'; // Adjust path according to your project structure

// GET all articles
export async function GET() {
  try {
    const articles = await prisma.articles.findMany({
      include: {
        user: true, // Optionally include user data with the articles
      },
    });

    return NextResponse.json(articles, { status: 200 });
  } catch (error) {
    console.error('Error fetching articles:', error);
    return NextResponse.json(
      { error: 'Failed to fetch articles', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}



// POST a new article
export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Create a new article based on the input data
    const newArticle = await prisma.articles.create({
      data: {
        article_content: body.article_content,  // Correct field
        score: body.score,
        tracking_id: body.tracking_id,
        reading_time: body.reading_time,
        reviewer: body.reviewer,
        user_id: body.user_id,  // Ensure that the user_id is provided
      },
    });

    return NextResponse.json(newArticle, { status: 201 });
  } catch (error) {
    console.error('Error creating new article:', error);
    return NextResponse.json(
      { error: 'Failed to create article', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
