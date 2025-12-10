import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Products from "@/models/Products";
import { verifyToken } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(req) {
    try {


        const body = await req.json();
        const product = body.product;


        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;
        const payload = await verifyToken(token);


        if (!payload) {
            return NextResponse.json(
                { message: "Umathrized" },
                { status: 400 }
            );
        }

        await connectDB()

            for (let item of product) {
                const product = await Products.findById(item.product).lean();
                if(product)
                {
                item.productName = product.productName;
                item.price = product.price;
                item.productImage = product.images[0]
                }
            }


       

        return NextResponse.json(
            product,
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