import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Users from "@/models/Users";
import bcrypt from "bcryptjs"
import { sendEmail } from "@/lib/sendEmail"; // your nodemailer/sendgrid function

export async function POST(req) {
  try {
    const body = await req.json();
    const email = body.email

    await connectDB();
    const user = await Users.findOne({ email });
    if (!user) {
      return NextResponse.json({ success: false, message: "User not found" });
    }

    if (user.resendAllowedAfter > Date.now()) {
      return NextResponse.json({
        success: false,
        message: `Please wait before resending OTP`,
      });
    }

    // 🔢 Generate new OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const hashOTP= await bcrypt.hash(otp, 10)

    user.otp = hashOTP;
    user.otpExpiry = Date.now() + 10 * 60 * 1000; // OTP valid 10 min
    user.resendAllowedAfter = Date.now() + 60 * 1000; // can resend after 1 min
    await user.save();

    await sendEmail(otp, user.name, user.email, user.purpose)

    return NextResponse.json({
      success: true,
      message: "OTP resent successfully",
    });

  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
