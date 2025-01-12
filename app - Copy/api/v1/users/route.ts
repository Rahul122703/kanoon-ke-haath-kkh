import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

// GET all users
export async function GET() {
  try{
    const users = await prisma.user.findMany();
    console.log("data fetched successfully");
    return NextResponse.json(users);
  }
  catch (error) {
    // Log error for debugging


    // Return a more detailed error response
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}

// POST a new user
export async function POST(request: Request) {
  try {
    // Parse the request body
    const body = await request.json();

    // Log the request body to debug
    console.log("Request Body:", body);

    // Check if body is null or undefined
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "No data received or invalid format" },
        { status: 400 }
      );
    }

    // Check if all required fields are provided
    const { name, background, mobile, email, password, state } = body;
    if (!name || !background || !mobile || !email || !password || !state) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Proceed to create the user in the database
    const newUser = await prisma.user.create({
      data: {
        name,
        background, // PROFESSIONAL, STUDENT, OTHERS
        organization: body.organization || null,
        mobile,
        email,
        password,
        state,
      },
    });

    return NextResponse.json(newUser);
  } catch (error) {
    // Log error for debugging
    console.error("Error processing request:", error);

    // Return a more detailed error response
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}