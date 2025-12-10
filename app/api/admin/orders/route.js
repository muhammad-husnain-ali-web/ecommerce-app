import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Orders from "@/models/Orders";
import { requireAdmin } from "@/lib/verifyRole";


export async function GET(req) {
    try{

        const auth = await requireAdmin();
        if (!auth.success) {
            return NextResponse.json(auth, { status: auth.status });
        }

        const { searchParams } = new URL(req.url)
        const page = parseInt(searchParams.get("page")) || 1
        const limit = 5;
        const skip = (page - 1) * limit

        await connectDB()
        const orders = await Orders.find().skip(skip).limit(limit)
        const totalOrders = await Orders.find().countDocuments();
        return NextResponse.json(
            { success: true, orders, totalOrders: Math.ceil(totalOrders/limit), currentPage: page },
            {status: 200}
        )

    }
    catch(error){
        console.error(error)
        return NextResponse.json(
            {message: "Server error"},
            {status: 500}
        )
    }
}