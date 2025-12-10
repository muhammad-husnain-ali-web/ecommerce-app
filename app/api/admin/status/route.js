import { NextResponse } from "next/server";
import connectDB from "@/db/connectDb";
import Orders from "@/models/Orders";
import Products from "@/models/Products";
import { requireAdmin } from "@/lib/verifyRole";

export async function POST(req) {
    try {
        const auth = await requireAdmin();
        if (!auth.success) {
            return NextResponse.json(auth, { status: auth.status });
        }

        const body = await req.json()
        const { orderId, states } = body.status

        await connectDB()
        const res = await Orders.findOne(
            { orderId },
        );
        if(res.status===states)
        {
            return NextResponse.json(
       { message: "Status is already" , status: 400 })
        }
        const update = await Orders.findOneAndUpdate(
            { orderId },
            { status: states },
        );
        if(states === "Cancelled")
        {
            for (const item of update.products) {
                await Products.updateOne(
                    { _id: item.product },                   
                    { $inc: { stock: +item.quantity } }
                );
            }
        }
        if(update.status === "Cancelled")
        {
            for (const item of update.products) {
                await Products.updateOne(
                    { _id: item.product },                   
                    { $inc: { stock: -item.quantity } }
                );
            }
        }
        

       
        return NextResponse.json(
       { message: "Status Updated Successfully" , status: 200 })
       

    }
    catch (error) {
        console.error(error)
        return NextResponse.json(
            { message: "Server error" },
            { status: 500 }
        )
    }
}