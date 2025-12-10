import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Products from "@/models/Products";

export async function GET() {
    try {

        await connectDB()
        const products = await Products.find({isActive: true})
            .sort({ createdAt: -1 })
            .limit(10);

        return NextResponse.json(
            products,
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