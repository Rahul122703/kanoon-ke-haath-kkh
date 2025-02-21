import { EmailTemplate } from '@/components/email-template';
import { Resend } from 'resend';
import bcrypt from 'bcrypt';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  const { email } = await request.json();

  try {
    const otp = generateOTP();
    const hashedOtp = await bcrypt.hash(otp, 10);

    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    console.log('otp', otp, 'email', email, 'hash', hashedOtp, 'expiry', expiresAt);

    // Resend API
    const response = await resend.emails.send({
      from: 'KKH <onboarding@resend.dev>',
      to: [email],
      subject: 'Verify Your Email',
      react: EmailTemplate({ firstName: email, otp }),
    });

    //console.log('Resensd response',response);

    return new Response (
      JSON.stringify({ hashedOtp, expiresAt }),
      { status: 200 }
    );
  } catch (error) {
    if (error?.response?.data?.error) {
      console.error('Resend error:', error.response.data.error);
      return new Response(
        JSON.stringify({ error: `Resend error: ${error.response.data.error.message}` }),
        { status: 500 }
      );
    }
    console.error('Error sending OTP:', error);
    return new Response(
      JSON.stringify({ error: 'An error occurred while sending OTP' }),
      { status: 500 }
    );
  }
}

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString(); 
}
