import { PrismaClient } from '@prisma/client';
import { NextRequest, NextResponse } from 'next/server';

// Initialize Prisma Client
const prisma = new PrismaClient();

// Named export for GET request to fetch all cases
export async function GET() {
  try {
    const cases = await prisma.cases.findMany();

    if (cases.length === 0) {
      return NextResponse.json({ message: 'No data in cases' });
    }

    return NextResponse.json(cases);
  } catch (error: unknown) {
    // Error handling
    if (error instanceof Error) {
      console.error('Error fetching cases:', error.message);
      return NextResponse.json(
        { error: true, message: 'Failed to fetch cases', details: error.message },
        { status: 500 }
      );
    }
    console.error('Unknown error:', error);
    return NextResponse.json(
      { error: true, message: 'Failed to fetch cases', details: 'Unknown error occurred' },
      { status: 500 }
    );
  }
}



export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Create a new case based on the input data
    const newCase = await prisma.cases.create({
      data: {
        case_content: body.case_content,
        tracking_id: body.tracking_id,
        reading_time: body.reading_time,
        reviewer: body.reviewer,
        user_id: body.user_id,
        score: body.score,
      },
    });

    return NextResponse.json(newCase, { status: 201 });
  } catch (error) {
    console.error('Error creating new case:', error);
    return NextResponse.json(
      { error: 'Failed to create case', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
