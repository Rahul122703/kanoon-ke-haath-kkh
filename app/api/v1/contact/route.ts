import { Resend } from 'resend';
import { ContactEmailTemplate } from '@/components/mail_templates/contactus-template';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    // Validation
    if (!name || !email || !message) {
      return Response.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }
    console.log('Received contact form data:', { name, email, message });
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Send email
    const { data, error } = await resend.emails.send({
      from: 'KKH <onboarding@kanoonkehaath.in>', // Replace with your verified domain
      to: ['support@kanoonkehaath.com'],
      subject: `New Contact Form Submission from ${name}`,
      react: ContactEmailTemplate({ name, email, message }),
    });

    console.log('Resend response:', data, error);

    if (error) {
      console.error('Resend error:', error);
      return Response.json(
        { error: 'Failed to send email' },
        { status: 500 }
      );
    }

    return Response.json(
      { success: true, message: 'Email sent successfully', id: data?.id },
      { status: 200 }
    );

  } catch (error) {
    console.error('API error:', error);
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}