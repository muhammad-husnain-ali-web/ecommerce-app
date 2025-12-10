import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Users from "@/models/Users";
import bcrypt from "bcryptjs"
import { sendEmail } from "@/lib/sendEmail";
import { passwordsMatch, isStrongPassword } from "@/lib/passwordCheker";

export async function POST(req) {
    try {

        const body = await req.json()
        const { name, email, password, confirmPassword } = body.user

        if (!passwordsMatch(password, confirmPassword)) {
            return NextResponse.json(
                { status: 400, success: false, message: "Passwords do not match" }
            )
        }

        if (!isStrongPassword(password)) {
            return NextResponse.json(
                { status: 400, success: false, message: "Password is not strong enough" }
            )
        }

        await connectDB()
        const existing = await Users.findOne({ email })
        if (existing) {
            return NextResponse.json(
                { status: 400, success: false, message: "User already exists" }
            )
        }

        const hashPassword = await bcrypt.hash(password, 10)
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const hashOTP= await bcrypt.hash(otp, 10)

        const newUser = new Users({
            name,
            email,
            otp: hashOTP,
            otpExpiry: Date.now() + 10 * 60 * 1000,
            resendAllowedAfter: Date.now() + 60 * 1000,
            password: hashPassword
        })

        await newUser.save();


        await sendEmail(otp, name, email, 'register')

        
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