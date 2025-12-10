import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Products from "@/models/Products";

export async function GET(req) {
    try{

        const {searchParams} = new URL(req.url)
        const page = parseInt(searchParams.get("page")) || 1
        const limit = 5;
        const skip = (page - 1)*limit
        await connectDB()
        const products = await Products.find({isActive: true}).skip(skip).limit(limit)
        const totalProducts = await Products.find({isActive: true}).countDocuments();
        return NextResponse.json(
            {success: true, products, totalProducts: Math.ceil(totalProducts/limit), currentPage: page, totalDocuments:totalProducts},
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