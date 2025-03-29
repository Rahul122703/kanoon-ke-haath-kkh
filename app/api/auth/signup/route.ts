import { NextResponse } from "next/server";
import prisma from "@/lib/prisma"; // 
import bcrypt from "bcrypt";

export async function POST(req: Request) {
  try {
    const { name, email, password, role } = await req.json();

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: role || "USER", 
      },
    });

    return NextResponse.json({ message: "User created successfully!", user: newUser }, { status: 201 });
  } catch (error) {
    console.error("Signup Error:", error);
    return NextResponse.json({ error: "Error signing up" }, { status: 500 });
  }
}
