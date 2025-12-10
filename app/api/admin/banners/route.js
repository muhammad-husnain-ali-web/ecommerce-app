import { NextResponse } from "next/server";
import Banners from "@/models/Banners";
import connectDB from "@/db/connectDb";
import { requireAdmin } from "@/lib/verifyRole";

export async function POST(req) {
    try {

        const auth = await requireAdmin();
        if (!auth.success) {
            return NextResponse.json(auth, { status: auth.status });
        }

        const body = await req.json()
        const { title, url } = body.banner

        if (!title || !url) {
            return NextResponse.json(
                { message: "Invalid Product data" },
                { status: 400 }
            );
        }

        await connectDB()

        const newBanner = new Banners({
            title: title,
            image: url[0]
        })

        await newBanner.save();
        return NextResponse.json(
            { message: "Banner Saved successfully" },
            { status: 200 }
        );

    }
    catch (error) {
        console.error(error)
        return NextResponse.json(
            { message: "Server error" },
            { status: 500 }
        )
    }
}