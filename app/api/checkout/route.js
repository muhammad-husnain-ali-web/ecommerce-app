import { NextResponse } from "next/server";
import Products from "@/models/Products";
import Orders from "@/models/Orders";
import connectDB from "@/db/connectDb";
import { verifyToken } from "@/lib/auth";
import { cookies } from "next/headers";
import { requireUser } from "@/lib/verifyRole";
import Stripe from "stripe";



const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const generatId = () => {
    return "ORD-" + Date.now() + "-" + Math.floor(Math.random() * 1000)
  }

export async function POST(req) {
  try {
    const auth = await requireUser();
    if (!auth.success) {
      return NextResponse.json(auth, { status: auth.status });
    }
    const body = await req.json()
    const {profile, products, total } = body.newOrder
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    const payload = await verifyToken(token);

    if (!payload.id || !profile.email || !products || products.length === 0 || total === 0) {
      return NextResponse.json({ message: "Invalid order data", status: 400 });
    }

    await connectDB()
    for (const item of products) {
      const product = await Products.findById(item.product);
      if (!product || product.stock < item.quantity || item.quantity <= 0 || !item.quantity || !item.product || product.isActive === false) {
        return NextResponse.json({ message: `Insufficient stock for ${product?.title}` || 'product' ,  status: 400 },)
      }
    }

    let productsForGateway = [];

    for (let item of products) {
      const product = await Products.findById(item.product).lean();
      if (!product) continue;

      item.qltyprice = item.quantity * product.price

      productsForGateway.push({
      name: product.productName,
      price: product.price,
      quantity: item.quantity,
    });
    }
    const newtotal = products.reduce((sum, i) => sum + i.qltyprice, 0);


    if (newtotal < 200) {
      return NextResponse.json({success: false, message: "Minumum amount should be 200"}, {status: 400 });
    }
    if (newtotal > 999999) {
      return NextResponse.json({success: false, message: "Maximun amount should be 999,999"},{ status: 400 });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: productsForGateway.map(item => ({
        price_data: {
          currency: "pkr",       // or "pkr" if needed
          product_data: { name: item.name },
          unit_amount: Math.round(item.price * 100)
        },
        quantity: item.quantity,
      })),
      mode: "payment",
      success_url: `${process.env.NEXT_PUBLIC_HOST}/order-confirmation`,
      cancel_url:`${process.env.NEXT_PUBLIC_HOST}/cancel`,
    });

    

    
    
    const orderId = generatId()


    const newOrder = new Orders({
      orderId: orderId,
      user: payload.id,
      customer: profile,
      stripeSessionId: session.id,
      products: products,
      total: newtotal
    })

    await newOrder.save();
    for (let item of products) {
      await Products.updateOne({ _id: item.product }, { $inc: { stock: -item.quantity } });
    }
    
    return NextResponse.json({success: true,  id: session.id, orderId}, {status: 200 });
  }
  catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}