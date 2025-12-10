import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Products from "@/models/Products";
import { requireAdmin } from "@/lib/verifyRole";

export async function POST(req) {
    try {

        const auth = await requireAdmin();
        if (!auth.success) {
            return NextResponse.json(auth, { status: auth.status });
        }

        const body = await req.json()
        const id = body.id
        
        await connectDB()
        const res = await Products.updateOne({ _id: id }, { $set: { isActive: false } })
        return NextResponse.json(
            res,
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