import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';

export async function POST(request:Request) {
  try {
    const body = await request.json();
    const { otp, hashedOtp, expiresAt } = body;
    //console.log(otp,hashedOtp,expiresAt)

    // Expiration
    if (new Date() > new Date(expiresAt)) {
      return NextResponse.json({ error: 'OTP has expired' }, { status: 400 });
    }

    // Verify the OTP
    const isOtpValid = await bcrypt.compare(otp, hashedOtp);
    //console.log(isOtpValid)

    if (!isOtpValid) {
      return NextResponse.json({ error: 'Invalid OTP' }, { status: 400 });
    }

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
  }
}
