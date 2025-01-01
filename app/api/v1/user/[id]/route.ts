import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(
  //GET specific user data by id
  req: Request,
  { params }: { params: { id: string } }
) {
  const user = await prisma.user.findUnique({
    where: { user_id: parseInt(params.id) },
  });

  if (!user)
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  return NextResponse.json(user);
}

// DELETE a user by ID
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const deletedUser = await prisma.user.delete({
    where: { user_id: parseInt(params.id) },
  });

  return NextResponse.json(deletedUser);
}

// PATCH (update) a user by ID
export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const body = await req.json();
  const updatedUser = await prisma.user.update({
    where: { user_id: parseInt(params.id) },
    data: body,
  });

  return NextResponse.json(updatedUser);
}
