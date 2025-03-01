import { NextResponse } from 'next/server';
import { EmailTemplate } from '@/components/email-template';
import { Resend } from 'resend';
import prisma from '@/lib/prisma';
import bcrypt from 'bcrypt';

  
const resend = new Resend(process.env.RESEND_API_KEY);
    

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password, mobile } = body;

    // Check if the name & email already exists in the database
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email },
          { name },
        ],
      },
    });

    if (existingUser) {
      const errorField = existingUser.email === email ? 'Email' : 'Name';
      return NextResponse.json(
        { error: `${errorField} already registered` },
        { status: 400 }
      );
    }

    // Generate a 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedOtp = await bcrypt.hash(otp, 10);
    const otpExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

    // Save OTP in the database
    await prisma.otp.create({
      data: {
        email,
        otp: hashedOtp,
        expires_at: otpExpiresAt,
      },
    });


    // send OTP to the user's email
    const { data, error } = await resend.emails.send({
      from: 'Kanoon Ke Haath <onboarding@resend.dev>',
      to: email,
      subject: 'Please verify your email',
      react: await EmailTemplate({ firstName: name, otp: otp }),
    });

    if (error) {
      return NextResponse.json({ error }, { status: 500 });
    }
    

    // If everything succeeds, insert the user with verified set to false
    await prisma.user.create({
      data: {
        name,
        email,
        password: await bcrypt.hash(password, 10),
        mobile,
        is_email_verified: false,
        is_mobile_verified: false
      },
    });

    return NextResponse.json(
      { message: 'User registered successfully, OTP sent' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error registering user:', error);
    return NextResponse.json(
      { error: 'Failed to register user', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}



// import { NextResponse } from 'next/server';
// import prisma from '@/lib/prisma';
// import bcrypt from 'bcrypt';

// // add email & verify email by otp
// // take mob no & verify by otp
// export async function POST(request: Request) {
//   try {
//     const body = await request.json();
//     const existingUser = await prisma.user.findUnique({
//       where: {
//         name: body.name,
//       },
//     });

//     if (existingUser) {
//       return NextResponse.json(
//         { error: 'Name already Taken, Provide Unique Name' },
//         { status: 400 }
//       );
//     }

//     const hashedPassword = await bcrypt.hash(body.password, 10);
//     const newUser = await prisma.user.create({
//       data: {
//         name: body.name,
//         password: hashedPassword,
//         email: body.email,
//         mobile: body.mobile
//       },
//     });

//     return NextResponse.json(
//       { user_id: newUser.user_id, name: newUser.name },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.error('Error registering user:', error);
//     return NextResponse.json(
//       {
//         error: 'Failed to register user',
//         details: error instanceof Error ? error.message : 'Unknown error',
//       },
//       { status: 500 }
//     );
//   }
// }
