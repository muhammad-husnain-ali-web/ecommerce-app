import { NextResponse } from "next/server";
import Products from "@/models/Products";
import connectDB from "@/db/connectDb";
import { requireAdmin } from "@/lib/verifyRole";

export async function POST(req) {
    try {

        const auth = await requireAdmin();
        if (!auth.success) {
            return NextResponse.json(auth, { status: auth.status });
        }

        const body = await req.json()
        const { productName, description, preview, price, stock } = body.product



        if (!productName || !preview ||preview.length !== 4 || !price || price === 0 || !stock || stock === 0) {
            return NextResponse.json(
                { message: "Invalid Product data" },
                { status: 400 }
            );
        }

        await connectDB()
        const product = await Products.findOne({ productName });
        if (product !== null) {
            return NextResponse.json(
                { message: "Product name should be unique" },
                { status: 400 }
            );
        }

        const newProduct = new Products({
            productName: productName,
            images: preview,
            description: description,
            price: price,
            stock: stock
        })

        await newProduct.save();
        return NextResponse.json(
            { message: "Product Saved successfully" },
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