import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Banners from "@/models/Banners";

export async function GET() {
    try{

        await connectDB()
        const banners = await Banners.find().sort({ createdAt: -1 })
        return NextResponse.json(
            banners,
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