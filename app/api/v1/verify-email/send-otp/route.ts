import { EmailTemplate } from '@/components/email-template';
import { Resend } from 'resend';
import prisma from '@/lib/prisma';
import bcrypt from 'bcrypt';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  const { username, password } = await request.json();

  try {
    // Find the user by username
    const user = await prisma.user.findUnique({
      where: { name: username },
    });

    if (!user) {
      return new Response(JSON.stringify({ error: 'User not found' }), { status: 404 });
    }

    // Verify the password
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return new Response(JSON.stringify({ error: 'Invalid credentials' }), { status: 401 });
    }

    // Check if the user is verified
    if (!user.is_email_verified) {
      // Generate a new OTP or verification token
      const otp = generateOTP(); // Implement this function to generate an OTP

      // Save the OTP and its expiration time to the database
      await prisma.user.update({
        where: { id: user.id },
        data: {
          otp,
          expires_at: new Date(Date.now() + 10 * 60 * 1000), // OTP expires in 10 minutes
        },
      });

      // Send the verification email
      await resend.emails.send({
        from: 'YourApp <no-reply@yourapp.com>',
        to: [user.email],
        subject: 'Verify Your Email',
        react: EmailTemplate({ firstName: user.name, otp }), // Customize your email template
      });

      return new Response(JSON.stringify({ message: 'User not verified. A new verification email has been sent.' }), { status: 403 });
    }

    // Proceed with the login process for verified users
    // ...

    return new Response(JSON.stringify({ message: 'Login successful' }), { status: 200 });
  } catch (error) {
    console.error('Error during login:', error);
    return new Response(JSON.stringify({ error: 'An error occurred during login' }), { status: 500 });
  }
}

function generateOTP() {
  // Implement your OTP generation logic here
  return Math.floor(100000 + Math.random() * 900000).toString(); // Example: 6-digit OTP
}
