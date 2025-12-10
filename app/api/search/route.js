
import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Products from "@/models/Products";

export async function GET(req) {
    try{

        const {searchParams} = new URL(req.url)
        const search = searchParams.get("search")
        await connectDB()
        const products = await Products.find({
            productName: { $regex: search, $options: "i" }, 
            isActive: true
        }
        )
        return NextResponse.json(
            {success: true, products},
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