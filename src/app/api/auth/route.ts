import { createOtpToken, generateOtp, verifyOtpToken } from "@/funcs/jwt";
import { sendEmail } from "@/service/sendEmail";
import { NextRequest, NextResponse } from "next/server";
import { saveOtpToken, getOtpToken, deleteOtpToken } from "@/funcs/tokenStore";

export async function POST(req: NextRequest) {
  const { email } = await req.json();

  const otp = generateOtp();
  const token = createOtpToken(email, otp);

  saveOtpToken(email, token);

  const info = await sendEmail(email, "Your OTP Code", `<h1>${otp}</h1>`);

  return NextResponse.json({ message: "OTP sent" + info.messageId });
}

export async function GET() {
  return NextResponse.json({ message: "pong" });
}

export async function PUT(req: NextRequest) {
  const { email, otp } = await req.json();

  const token = getOtpToken(email);
  if (!token) {
    return NextResponse.json(
      { error: "No OTP found for this email" },
      { status: 400 }
    );
  }

  const result = verifyOtpToken(token, otp);

  if (!result.valid) {
    return NextResponse.json({ error: result.message }, { status: 400 });
  }

  deleteOtpToken(email);

  return NextResponse.json({ message: "OTP valid", email: result.email });
}
