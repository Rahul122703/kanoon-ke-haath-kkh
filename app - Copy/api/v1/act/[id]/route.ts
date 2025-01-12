import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma'; // Ensure correct import for Prisma

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    const act = await prisma.acts.findUnique({
      where: {
        act_id: parseInt(id), // Parse the ID as an integer
      },
      include: {
        user: true, // Include user details if required
      },
    });

    if (!act) {
      return NextResponse.json({ error: 'Act not found' }, { status: 404 });
    }

    return NextResponse.json(act, { status: 200 });
  } catch (error) {
    console.error('Error fetching act:', error);
    return NextResponse.json(
      { error: 'Failed to fetch act', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
    try {
      const { id } = params;
      const body = await request.json();
  
      const updatedAct = await prisma.acts.update({
        where: {
          act_id: parseInt(id), // Parse the ID as an integer
        },
        data: {
          act_content: body.act_content,
          publish_date: new Date(body.publish_date), // Ensure date formatting
          score: body.score,
          tracking_id: body.tracking_id,
          reading_time: body.reading_time,
          reviewer: body.reviewer,
          user_id: body.user_id, // Reference the associated user
        },
      });
  
      return NextResponse.json(updatedAct, { status: 200 });
    } catch (error) {
      console.error('Error updating act:', error);
      return NextResponse.json(
        { error: 'Failed to update act', details: error instanceof Error ? error.message : 'Unknown error' },
        { status: 500 }
      );
    }
  }

  export async function PATCH(request: Request, { params }: { params: { id: string } }) {
    try {
      const { id } = params;
      const body = await request.json();
  
      const updatedAct = await prisma.acts.update({
        where: {
          act_id: parseInt(id), // Parse the ID as an integer
        },
        data: {
          act_content: body.act_content || undefined,
          publish_date: body.publish_date ? new Date(body.publish_date) : undefined,
          score: body.score || undefined,
          tracking_id: body.tracking_id || undefined,
          reading_time: body.reading_time || undefined,
          reviewer: body.reviewer || undefined,
          user_id: body.user_id || undefined,
        },
      });
  
      return NextResponse.json(updatedAct, { status: 200 });
    } catch (error) {
      console.error('Error partially updating act:', error);
      return NextResponse.json(
        { error: 'Failed to partially update act', details: error instanceof Error ? error.message : 'Unknown error' },
        { status: 500 }
      );
    }
  }

  export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    try {
      const { id } = params;
  
      const deletedAct = await prisma.acts.delete({
        where: {
          act_id: parseInt(id), // Parse the ID as an integer
        },
      });
  
      return NextResponse.json(deletedAct, { status: 200 });
    } catch (error) {
      console.error('Error deleting act:', error);
      return NextResponse.json(
        { error: 'Failed to delete act', details: error instanceof Error ? error.message : 'Unknown error' },
        { status: 500 }
      );
    }
  }
  