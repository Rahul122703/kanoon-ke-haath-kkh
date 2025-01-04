import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma'; // Ensure the correct import path is used

// GET - Retrieve a particular article by its article_id
export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    // Fetch article by article_id, including user info
    const article = await prisma.articles.findUnique({
      where: {
        article_id: parseInt(id), // Ensure the ID is an integer
      },
      include: {
        user: true, // Include related user info
      },
    });

    if (!article) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 });
    }

    return NextResponse.json(article, { status: 200 });
  } catch (error) {
    console.error('Error fetching article:', error);
    return NextResponse.json({ error: 'Failed to fetch article' }, { status: 500 });
  }
}

// PUT - Replace the entire article by its article_id
export async function PUT(request: Request, { params }: { params: { id: string } }) {
    try {
      const { id } = params;
      const body = await request.json();
  
      // Ensure the fields are correct and not missing in the request
      const updatedArticle = await prisma.articles.update({
        where: {
          article_id: parseInt(id), // Ensure the article_id is parsed as an integer
        },
        data: {
          article_content: body.article_content,
          publish_date: body.publish_date ? new Date(body.publish_date) : new Date(), // Default to current date if not provided
          score: body.score,
          tracking_id: body.tracking_id,
          reading_time: body.reading_time,
          reviewer: body.reviewer,
          user_id: body.user_id, // Assuming user_id is valid
        },
      });
  
      return NextResponse.json(updatedArticle, { status: 200 });
    } catch (error) {
      console.error('Error updating article:', error);
      return NextResponse.json({ error: 'Failed to update article' }, { status: 500 });
    }
  }
  
// PATCH - Partially update the article by its article_id
export async function PATCH(request: Request, { params }: { params: { id: string } }) {
    try {
      const { id } = params;
      const body = await request.json();
  
      // Partial update, only updating the provided fields
      const updatedArticle = await prisma.articles.update({
        where: {
          article_id: parseInt(id), // Ensure the article_id is parsed as an integer
        },
        data: {
          article_content: body.article_content || undefined,
          publish_date: body.publish_date ? new Date(body.publish_date) : undefined,
          score: body.score || undefined,
          tracking_id: body.tracking_id || undefined,
          reading_time: body.reading_time || undefined,
          reviewer: body.reviewer || undefined,
          user_id: body.user_id || undefined, // Reference to user_id (optional in partial update)
        },
      });
  
      return NextResponse.json(updatedArticle, { status: 200 });
    } catch (error) {
      console.error('Error partially updating article:', error);
      return NextResponse.json({ error: 'Failed to partially update article' }, { status: 500 });
    }
  }
  

// DELETE - Delete a particular article by its article_id
export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    try {
      const { id } = params;
  
      // Delete the article by its article_id
      const deletedArticle = await prisma.articles.delete({
        where: {
          article_id: parseInt(id), // Ensure the article_id is parsed as an integer
        },
      });
  
      return NextResponse.json(deletedArticle, { status: 200 });
    } catch (error) {
      console.error('Error deleting article:', error);
      return NextResponse.json({ error: 'Failed to delete article' }, { status: 500 });
    }
  }
  
