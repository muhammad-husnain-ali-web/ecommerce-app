import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Banners from "@/models/Banners";
import { requireAdmin } from "@/lib/verifyRole";

export async function POST(req) {
    try {

        const auth = await requireAdmin();
        if (!auth.success) {
            return NextResponse.json(auth, { status: auth.status });
        }


        const body = await req.json();
        const {
            id,
            title,
            url,
        } = body.banner;

        await connectDB()

        let res = await Banners.updateOne(
            { _id: id },
            {
                $set: {

                    title: title,
                    image: url[0],
                }
            }
        );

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