// import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import twilio from "twilio";
import prisma from "@/lib/prisma";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const serviceId = process.env.TWILIO_SERVICE_ID;

const client = twilio(accountSid, authToken);

export async function POST(request: NextRequest) {
  try {
    // Validate environment variables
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

    // // Fetch the user from the database using Prisma
    // const user = await prisma.user.findUnique({
    //   where: { email: session.user.name },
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
     const { name } = body;
 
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


    // Send OTP using Twilio
    const twilioResponse = await client.verify.v2
      .services(serviceId)
      .verifications.create({
        to: `+${user.mobile}`,
        channel: "sms",
        // customMessage: `Your verification code is {#{code}}. Please enter this code to verify your phone number.`
      });

    if (twilioResponse.status === "pending") {
      return NextResponse.json({ sent: true }, { status: 200 });
    }

    return NextResponse.json({ sent: false }, { status: 500 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    );
  }
}
