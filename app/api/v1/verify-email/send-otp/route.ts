import { EmailTemplate } from '@/components/mail_templates/email-template';
import { Resend } from 'resend';
import bcrypt from 'bcrypt';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  const { email } = await request.json();

  try {
    const otp = generateOTP();
    const hashedOtp = await bcrypt.hash(otp, 10);

    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 mins exp
    console.log(
      "otp",
      otp,
      "email",
      email,
      "hash",
      hashedOtp,
      "expiry",
      expiresAt
    );

    // Resend API
    const response = await resend.emails.send({
      from: "KKH <onboarding@kanoonkehaath.in>", //<onboarding@resend.dev>
      to: [email],
      subject: "Verify Your Email",
      react: await EmailTemplate({ firstName: email, otp }),
    });

    //console.log('resensd response',response);

    return new Response(JSON.stringify({ hashedOtp, expiresAt }), {
      status: 200,
    });
  } catch (error) {
    if (error instanceof Error) {
      const errorMessage = (error as any)?.response?.data?.error?.message;

      if (errorMessage) {
        console.error("Resend error:", errorMessage);
        return new Response(
          JSON.stringify({ error: `Resend error: ${errorMessage}` }),
          { status: 500 }
        );
      }
    }

    console.error("Error sending OTP:", error);
    return new Response(
      JSON.stringify({ error: "An error occurred while sending OTP" }),
      { status: 500 }
    );
  }
}

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
