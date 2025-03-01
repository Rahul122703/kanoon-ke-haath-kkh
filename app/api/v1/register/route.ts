import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcrypt';

export async function POST(request:Request) {
  try {
    const body = await request.json();
    const { name, password, email } = body;
    //console.log("from frontend register", { name, email });

    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ email }, { name }],
      },
    });

    if (existingUser) {
      const errorField = existingUser.email === email ? 'Email' : 'Name';
      //console.log("User already exists:", existingUser);
      return NextResponse.json(
        { error: `${errorField} already registered` },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    //console.log("User Created:", newUser);
    return NextResponse.json({ message: 'User registered successfully' }, { status: 200 });

  } catch (error) {
    console.error('Error registering user:', error);
    return NextResponse.json(
      {
        error: 'Failed to register user',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
