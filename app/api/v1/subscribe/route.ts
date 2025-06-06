import { NextResponse } from "next/server";
import { Resend } from "resend";
import SubscribeEmailTemplate from "@/components/mail_templates/subscribeEmail";

const resend = new Resend(process.env.RESEND_API_KEY || "your-resend-api-key");

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email } = body;

    console.log("Backend: Received email =>", email);

    if (
      !email ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      console.log("Backend: Invalid email format");
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    const response = await resend.emails.send({
      from: "KKH <onboarding@kanoonkehaath.in>", // Replace with your verified domain
      to: ["support@kanoonkehaath.com"],
      subject: `New Legal Update Subscription`,
      react: SubscribeEmailTemplate({ email }),
    });

    console.log("Backend: Email sent successfully", response);
    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Backend: Failed to send email", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
