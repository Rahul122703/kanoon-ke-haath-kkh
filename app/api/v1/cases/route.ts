import { PrismaClient } from '@prisma/client';
import { NextRequest, NextResponse } from 'next/server';

// Initialize Prisma Client
const prisma = new PrismaClient();

// GET: Fetch all cases
export async function GET() {
  try {
    const cases = await prisma.cases.findMany();

    if (cases.length === 0) {
      return NextResponse.json({ message: 'No cases found' });
    }

    return NextResponse.json(cases);
  } catch (error) {
    return handleError(error, 'Failed to fetch cases');
  }
}

// POST: Create a new case
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { 
      case_content, 
      publish_date, 
      score, 
      tracking_id, 
      reading_time, 
      reviewer, 
      user_id 
    } = body;

    // Validate required fields
    if (!case_content || !user_id) {
      return NextResponse.json(
        { error: true, message: 'Missing required fields: case_content and user_id.' },
        { status: 400 }
      );
    }

    // Create a new case
    const newCase = await prisma.cases.create({
      data: {
        case_content,
        publish_date: publish_date ? new Date(publish_date) : undefined, // Optional
        score: score || 0, // Default to 0 if not provided
        tracking_id, // Optional
        reading_time, // Optional
        reviewer, // Optional
        user_id,
      },
    });

    return NextResponse.json(newCase, { status: 201 });
  } catch (error) {
    return handleError(error, 'Failed to create a new case');
  }
}

// Helper function to handle errors
function handleError(error: unknown, defaultMessage: string) {
  if (error instanceof Error) {
    console.error(defaultMessage, error.message);
    return NextResponse.json(
      { error: true, message: defaultMessage, details: error.message },
      { status: 500 }
    );
  }

  console.error(defaultMessage, error);
  return NextResponse.json(
    { error: true, message: defaultMessage, details: 'Unknown error occurred' },
    { status: 500 }
  );
}
