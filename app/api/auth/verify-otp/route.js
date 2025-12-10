import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Users from "@/models/Users";
import jwt from "jsonwebtoken"
import { cookies } from "next/headers";
import bcrypt from "bcryptjs"

const JWT_SECRET = process.env.JWT_SECRET

const setCookies = async (user, cookieStore) => {
    const token = jwt.sign(
    {
      id: user._id,
      name: user.name,
      role: user.role,
    },
    JWT_SECRET,
    { expiresIn: "2d" }
  );

   // ✅ no await here
  cookieStore.set("token", token, {
    httpOnly: true,
    path: "/",
    secure: true,
    maxAge: 2 * 24 * 60 * 60, // 2 days
  });
}

export async function POST(req) {
    try {
        const cookieStore = await cookies();
        const body = await req.json()
        const { OTP, email } = body.verification

        await connectDB()
        const user = await Users.findOne({ email })
        if (!user) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 200 }
            )
        }

        const isMatch =  await bcrypt.compare(OTP, user.otp)

        if (!isMatch) {
            return NextResponse.json(
                { success: false, message: "Invaild OTP" },
                { status: 200 }
            )
        }

        if (isMatch && user.otpExpiry < Date.now()) {
            return NextResponse.json(
                { success: false, message: "OTP expired" },
                { status: 200 }
            )
        }


        if (user.purpose === "register") {

            if (isMatch) {
                user.isVerified = true;
                user.otp = null;
                user.resendAllowedAfter = null
                user.otpExpiry = null;
                await user.save();

                setCookies(user, cookieStore)
                return NextResponse.json(
                    { success: true, message: "Email verified successfully", purpose: 'register', user: { _id: user._id, name: user.name, role: user.role } },
                    { status: 200 }
                )
            }

        }


        if (user.purpose === "login") {
            
            if (isMatch) {
                if (!user.isVerified) {
                    user.isVerified = true;
                }
                
                
                user.otp = null;
                user.resendAllowedAfter = null
                user.otpExpiry = null;
                await user.save()
                
                setCookies(user, cookieStore)

                return NextResponse.json(
                    { success: true, message: "login successfully", purpose: 'login', user: { _id: user._id, name: user.name, role: user.role } },
                    { status: 200 }
                )
            }

        }
        if (user.purpose === "forgot-password") {

            if (isMatch) {

                if (!user.isVerified) {
                    user.isVerified = true;
                }

                user.otp = null;
                user.resendAllowedAfter = null
                user.otpExpiry = null;
                await user.save()

                const tempToken = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: "10m" });

                return NextResponse.json({
                    success: true,
                    message: "OTP verified, proceed to reset password",
                    purpose: "forgot-password",
                    token: tempToken
                });
            }

        }



    }
    catch (error) {
        console.error(error)
        return NextResponse.json(
            { message: "Server error" },
            { status: 500 }
        )
    }
}