import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma'; // Update the path to your Prisma instance

export async function GET() {
  try {
    const acts = await prisma.acts.findMany({
      include: {
        user: true, // Includes user details from the related `User` model
      },
    });

    if (acts.length === 0) {
      return NextResponse.json({ message: 'No acts found' }, { status: 200 });
    }

    return NextResponse.json(acts, { status: 200 });
  } catch (error) {
    console.error('Error fetching acts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch acts', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
    try {
      const body = await request.json();
  
      const newAct = await prisma.acts.create({
        data: {
          act_content: body.act_content,
          publish_date: body.publish_date ? new Date(body.publish_date) : new Date(),
          score: body.score,
          tracking_id: body.tracking_id,
          reading_time: body.reading_time,
          reviewer: body.reviewer,
          user_id: body.user_id, // Foreign key reference to `User`
        },
      });
  
      return NextResponse.json(newAct, { status: 201 });
    } catch (error) {
      console.error('Error creating act:', error);
      return NextResponse.json(
        { error: 'Failed to create act', details: error instanceof Error ? error.message : 'Unknown error' },
        { status: 500 }
      );
    }
  }
   