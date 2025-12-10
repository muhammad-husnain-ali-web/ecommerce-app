import { NextResponse } from "next/server";
import Stripe from "stripe";
import Orders from "@/models/Orders";
import connectDB from "@/db/connectDb";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req) {
  try {
    const sig = req.headers.get("stripe-signature");
    const body = await req.text(); // important: raw body for Stripe
    const event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);

    await connectDB();

    // Handle successful payment
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;

      await Orders.findOneAndUpdate(
        { stripeSessionId: session.id },
        { $set: { paymentStatus: "paid" } }
      );
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("⚠️ Webhook error", err.message);
    return NextResponse.json({ error: err.message }, { status: 400 });
  }
}
// stripe listen --forward-to localhost:3000/api/stripe-webhook
// stripe trigger checkout.session.completed