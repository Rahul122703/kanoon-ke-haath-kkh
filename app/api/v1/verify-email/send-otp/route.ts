import { EmailTemplate } from '@/components/email-template';
import { Resend } from 'resend';
<<<<<<< Updated upstream
=======
import prisma from '@/lib/prisma';
>>>>>>> Stashed changes
import bcrypt from 'bcrypt';

const resend = new Resend(process.env.RESEND_API_KEY);

<<<<<<< Updated upstream
export async function POST(request:Request) {
  const { email } = await request.json();

  try {
    const otp = generateOTP();
    const hashedOtp = await bcrypt.hash(otp, 10);

    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 mins exp
    console.log('otp', otp, 'email', email, 'hash', hashedOtp, 'expiry', expiresAt);

    // Resend API
    const response = await resend.emails.send({
      from: 'KKH <onboarding@resend.dev>',
      to: [email],
      subject: 'Verify Your Email',
      react: await EmailTemplate({ firstName: email, otp }),
    });

    //console.log('resensd response',response);

    return new Response (
      JSON.stringify({ hashedOtp, expiresAt }),
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof Error) {
      const errorMessage = (error as any)?.response?.data?.error?.message;

      if (errorMessage) {
        console.error('Resend error:', errorMessage);
        return new Response(
          JSON.stringify({ error: `Resend error: ${errorMessage}` }),
          { status: 500 }
        );
      }
    }

    console.error('Error sending OTP:', error);
    return new Response(
      JSON.stringify({ error: 'An error occurred while sending OTP' }),
      { status: 500 }
    );
=======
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
>>>>>>> Stashed changes
  }
}

function generateOTP() {
<<<<<<< Updated upstream
  return Math.floor(100000 + Math.random() * 900000).toString(); 
=======
  // Implement your OTP generation logic here
  return Math.floor(100000 + Math.random() * 900000).toString(); // Example: 6-digit OTP
>>>>>>> Stashed changes
}
