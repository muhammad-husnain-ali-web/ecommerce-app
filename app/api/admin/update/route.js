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


        const body = await req.json();
        const {
            id,
            description,
            preview,
            price,
            stock
        } = body.product;


        if (!preview ||preview.length !== 4 || !price || price === 0 || !stock || stock === 0) {
                    return NextResponse.json(
                        { message: "Invalid Product data" },
                        { status: 400 }
                    );
                }

        await connectDB()
        let res = await Products.updateOne(
                            { _id: id }, 
                            {$set: {

                                description: description, 
                                images: preview,
                                price: price,
                                stock: stock
                            }   }
                        );

        return NextResponse.json(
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