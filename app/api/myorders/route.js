import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Orders from "@/models/Orders";
import { verifyToken } from "@/lib/auth";
import { cookies } from "next/headers";
import { requireUser } from "@/lib/verifyRole";

export async function GET(req) {
    try {

        const auth = await requireUser();
        if (!auth.success) {
            return NextResponse.json(auth, { status: auth.status });
        }
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;
        const payload = await verifyToken(token);
        await connectDB();

        const { searchParams } = new URL(req.url)
        const page = parseInt(searchParams.get("page")) || 1
        const limit = 5;
        const skip = (page - 1) * limit
        const orders = await Orders.find({ user: payload.id },
            { user: 0 }).skip(skip).limit(limit)

        const totalOrders = await Orders.find(
            { user: payload.id }
        ).countDocuments();

        return NextResponse.json(
            { success: true, orders, totalOrders: Math.ceil(totalOrders/limit), currentPage: page },
            {status: 200}
        )

    }
    catch (error) {
        console.error(error);
        return NextResponse.json(
            { message: "Server error" },
            { status: 500 }
        )

    }

}