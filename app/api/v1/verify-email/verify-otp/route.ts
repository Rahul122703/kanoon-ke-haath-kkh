import { NextResponse } from 'next/server';
<<<<<<< Updated upstream
import bcrypt from 'bcrypt';

export async function POST(request:Request) {
  try {
    const body = await request.json();
    const { otp, hashedOtp, expiresAt } = body;
    //console.log(otp,hashedOtp,expiresAt)

    // Expiration
    if (new Date() > new Date(expiresAt)) {
=======
import prisma from '@/lib/prisma';
import bcrypt from 'bcrypt';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, otp } = body;

    // Fetch the latest OTP record for the email
    const otpRecord = await prisma.otp.findFirst({
      where: { email },
      orderBy: { created_at: 'desc' }, // Use the latest OTP
    });

    if (!otpRecord) {
      return NextResponse.json({ error: 'Invalid or expired OTP' }, { status: 400 });
    }

    // Check if OTP has expired
    if (new Date() > otpRecord.expiresAt) {
>>>>>>> Stashed changes
      return NextResponse.json({ error: 'OTP has expired' }, { status: 400 });
    }

    // Verify the OTP
<<<<<<< Updated upstream
    const isOtpValid = await bcrypt.compare(otp, hashedOtp);
    //console.log(isOtpValid)
=======
    const isOtpValid = await bcrypt.compare(otp, otpRecord.otp);
>>>>>>> Stashed changes

    if (!isOtpValid) {
      return NextResponse.json({ error: 'Invalid OTP' }, { status: 400 });
    }

<<<<<<< Updated upstream
    return NextResponse.json({ message: 'OTP verified successfully!' }, { status: 200 });
  } catch (error) {
    console.error('Error verifying OTP:', error);
    if (error instanceof Error) {
      return NextResponse.json(
        { error: 'Failed to verify OTP', details: error.message },
        { status: 500 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to verify OTP', details: 'An unknown error occurred' },
      { status: 500 }
    );    
=======
    // OTP is valid - Update user's verified status
    await prisma.user.update({
      where: { email },
      data: { is_email_verified: true },
    });

    // Optionally, delete the OTP record to prevent reuse
    await prisma.otp.deleteMany({
      where: { email },
    });

    return NextResponse.json({ message: 'OTP verified successfully, user verified' }, { status: 200 });
  } catch (error) {
    console.error('Error verifying OTP:', error);
    return NextResponse.json(
      { error: 'Failed to verify OTP', details: error.message },
      { status: 500 }
    );
>>>>>>> Stashed changes
  }
}
