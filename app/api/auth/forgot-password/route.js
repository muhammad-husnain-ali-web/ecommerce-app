import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Users from "@/models/Users";
import bcrypt from "bcryptjs"
import { sendEmail } from "@/lib/sendEmail";

export async function POST(req) {
    try {

        const body = await req.json()
        const email  = body.email

       await connectDB()
        const user = await Users.findOne({ email })
        if (!user) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 200 }
            )
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const hashOTP= await bcrypt.hash(otp, 10)

        user.otp = hashOTP;
        user.otpExpiry = Date.now() + 10 * 60 * 1000;
        user.resendAllowedAfter = Date.now() + 60 * 1000;
        user.purpose = "forgot-password"
        await user.save();


        await sendEmail(otp, user.name, email, 'forgot-password')

        
        return NextResponse.json(
            {  success: true, message: "OTP send to your email. Please verify", email},
            {status: 200}
        )

    }
    catch (error) {
        console.error(error)
        return NextResponse.json(
            { message: "Server error" },
            { status: 500 }
        )
    }
}