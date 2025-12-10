import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Banners from "@/models/Banners";
import { requireAdmin } from "@/lib/verifyRole";

export async function DELETE(req) {
    try {

        const auth = await requireAdmin();
        if (!auth.success) {
            return NextResponse.json(auth, { status: auth.status });
        }

        const body = await req.json()
        const id = body.id

        await connectDB()
        const res = await Banners.deleteOne(
            { _id: id }
        )
        if (res.deletedCount === 0) {
            return NextResponse.json(
                { message: "error" },
                { status: 400 }
            )
        }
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