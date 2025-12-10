import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Users from "@/models/Users";
import bcrypt from "bcryptjs"
import { sendEmail } from "@/lib/sendEmail";

const JWT_SECRET = process.env.JWT_SECRET

export async function POST(req) {
    try {

        const body = await req.json()
        const {email, password } = body.user

        await connectDB()
        const user = await Users.findOne({ email })
        if (!user) {
            return NextResponse.json(
                { status: 400 , success: false, message: "Invalid credentials" }
            )
        }
        
        const isMatch =  await bcrypt.compare(password, user.password)
        if(!isMatch)
        {
            return NextResponse.json(
                { status: 400 , success: false, message: "Invalid credentials" }
            )
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const hashOTP= await bcrypt.hash(otp, 10)
        
        user.otp = hashOTP;
        user.otpExpiry = Date.now() + 10 * 60 * 1000;
        user.resendAllowedAfter = Date.now() + 60 * 1000;
        user.purpose = "login";
        await user.save();

        await sendEmail(otp, user.name, email, 'login')
        
        return NextResponse.json(
            {status: 200 , success: true, message: "User found successfully", email }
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