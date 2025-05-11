import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOption as authOptions } from "@/app/api/auth/[...nextauth]/route";
import prisma from "@/lib/prisma";

// Define the session type
interface SessionUser {
  email?: string | null;
  name?: string | null;
  image?: string | null;
  user_id?: string;
}

interface Session {
  user?: SessionUser;
}

export async function POST(request: NextRequest) {
  try {
    // Get the user's session using getServerSession
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // Parse the request body
    const body = await request.json();
    const { background, organization } = body;

    // Validate the background value
    if (background && !["PROFESSIONAL", "STUDENT", "OTHERS"].includes(background)) {
      return NextResponse.json(
        { error: "Invalid background value" },
        { status: 400 }
      );
    }

    // Update the user's information in the database
    const updatedUser = await prisma.user.update({
      where: {
        email: session.user.email,
      },
      data: {
        background: background as "PROFESSIONAL" | "STUDENT" | "OTHERS" | null,
        organization: organization || null,
      },
    });

    return NextResponse.json(
      { 
        message: "User information updated successfully",
        user: {
          id: updatedUser.user_id,
          name: updatedUser.name,
          email: updatedUser.email,
          background: updatedUser.background,
          organization: updatedUser.organization,
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating user information:", error);
    return NextResponse.json(
      { 
        error: "Failed to update user information",
        details: error instanceof Error ? error.message : "Unknown error"
      },
      { status: 500 }
    );
  }
} 