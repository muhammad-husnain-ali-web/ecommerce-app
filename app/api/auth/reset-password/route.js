import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Users from "@/models/Users";
import bcrypt from "bcryptjs"
import { verifyToken } from "@/lib/auth";
import { passwordsMatch ,isStrongPassword } from "@/lib/passwordCheker";

export async function POST(req) {
    try {

        const body = await req.json()
        const { password, confirmPassword, token } = body.resetPassword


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

        const payload = await verifyToken(token);

        if (payload===null) {
            return NextResponse.json(
                { status: 400, success: false, message: "Invalid credentials" }
            )
        }

        await connectDB()
        const user = await Users.findOne({ email: payload.email })
        if (!user) {
            return NextResponse.json(
                { status: 400, success: false, message: "User not found" }
            )
        }



        const hashPassword = await bcrypt.hash(password, 10)
        user.password = hashPassword
        await user.save();

        return NextResponse.json(
            { success: true, message: "Password Chenge you can login" },
            { status: 200 }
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