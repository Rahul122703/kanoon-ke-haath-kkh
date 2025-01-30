import prisma from "@/lib/prisma";
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const serviceId = process.env.TWILIO_SERVICE_ID;

const client = twilio(accountSid, authToken);

export async function POST(request: NextRequest) {
  try {
    // Verify Twilio configuration
    if (!accountSid || !authToken || !serviceId) {
      return NextResponse.json(
        { error: "Twilio configuration missing" },
        { status: 500 }
      );
    }

    // const session = await getToken({ req: request });

    // if (!session || !session.user) {
    //   return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    // }

    // const { searchParams } = new URL(request.url);
    // const otp = searchParams.get("otp");

    // if (!otp) {
    //   return NextResponse.json(
    //     { error: "OTP is required" },
    //     { status: 400 }
    //   );
    // }

    // // Fetch the user from the database
    // const user = await prisma.user.findUnique({
    //   where: { email: session.user.email },
    // });

    // if (!user) {
    //   return NextResponse.json(
    //     { message: "User not found" },
    //     { status: 404 }
    //   );
    // }


        /////////////////////////////////

    // change POST to GET

     // Extract the name from the request body
     const body = await request.json();
     console.log(body)
     const { name, otp } = body;
 
     if (!name) {
       return NextResponse.json({ message: "Name is required" }, { status: 400 });
     }
 
     // Fetch user from the database using Prisma
     const user = await prisma.user.findUnique({
       where: { name },
     });
 
     if (!user) {
       return NextResponse.json({ message: "User not found" }, { status: 404 });
     }

    //////////////////////////////////////////


    // Verify the OTP
    const twilioResponse = await client.verify.v2
      .services(serviceId)
      .verificationChecks.create({
        to: `+${user.mobile}`,
        code: otp,
      });

    if (twilioResponse.status === "approved") {
      await prisma.user.update({
        where: { email: user.email },
        data: { is_mobile_verified: true },
      });
      return NextResponse.json({ verified: true }, { status: 200 });
    }

    return NextResponse.json({ verified: false }, { status: 400 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
