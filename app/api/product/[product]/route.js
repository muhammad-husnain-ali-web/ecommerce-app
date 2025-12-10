import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Products from "@/models/Products";

export async function GET(req, { params }) {

    try {
        const { product } = await params
        await connectDB()
        const productDetail = await Products.findOne({
            productName:
                { $regex: new RegExp(`^${product}` , "i") }
        }
        );
        return NextResponse.json(
            productDetail,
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