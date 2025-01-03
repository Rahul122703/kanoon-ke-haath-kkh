// app/api/v1/case/[id]/route.ts

import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    // Fetch a specific case by case_id
    const caseData = await prisma.cases.findUnique({
      where: {
        case_id: parseInt(id),  // Ensure that case_id is parsed as an integer
      },
    });

    if (!caseData) {
      return NextResponse.json({ error: 'Case not found' }, { status: 404 });
    }

    return NextResponse.json(caseData, { status: 200 });
  } catch (error) {
    console.error('Error fetching case:', error);
    return NextResponse.json(
      { error: 'Failed to fetch case' },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const body = await request.json();

    // Update the case by its case_id
    const updatedCase = await prisma.cases.update({
      where: {
        case_id: parseInt(id),  // Ensure that case_id is parsed as an integer
      },
      data: {
        case_content: body.case_content,
        tracking_id: body.tracking_id,
        reading_time: body.reading_time,
        reviewer: body.reviewer,
        user_id: body.user_id,  // Reference to user_id
        score: body.score,
      },
    });

    return NextResponse.json(updatedCase, { status: 200 });
  } catch (error) {
    console.error('Error updating case:', error);
    return NextResponse.json(
      { error: 'Failed to update case' },
      { status: 500 }
    );
  }
}



export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const body = await request.json();

    console.log('Received PATCH request for ID:', id); // Log the ID
    console.log('Request Body:', body); // Log the request body

    // Perform the update only if necessary fields are provided
    const updatedCase = await prisma.cases.update({
      where: {
        case_id: parseInt(id), // Ensure that case_id is parsed as an integer
      },
      data: {
        case_content: body.case_content || undefined,
        tracking_id: body.tracking_id || undefined,
        reading_time: body.reading_time || undefined,
        reviewer: body.reviewer || undefined,
        user_id: body.user_id || undefined,
        score: body.score || undefined, // Only update if provided
      },
    });

    console.log('Updated Case:', updatedCase); // Log the updated case data

    return NextResponse.json(updatedCase, { status: 200 });
  } catch (error) {
    console.error('Error partially updating case:', error);
    return NextResponse.json(
      { error: 'Failed to partially update case', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}



export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params;

    // Delete the case by its case_id
    const deletedCase = await prisma.cases.delete({
      where: {
        case_id: parseInt(id),  // Ensure that case_id is parsed as an integer
      },
    });

    return NextResponse.json(deletedCase, { status: 200 });
  } catch (error) {
    console.error('Error deleting case:', error);
    return NextResponse.json(
      { error: 'Failed to delete case' },
      { status: 500 }
    );
  }
}
