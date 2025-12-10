import mongoose from "mongoose";
const { Schema, model, models } = mongoose;

const OrdersSchema = new Schema({
    orderId: { type: String, required: true },
    user: { type: Schema.Types.ObjectId, ref:"Users", required: true },
    customer: {
        name: { type: String, required: true },
        email: { type: String, required: true },
        address: { type: String, required: true },
        city: { type: String, required: true },
        postal: { type: String, required: true },
        feedback: { type: String, required: true },
    },
    products: [{
        _id: false,
        product: { type: Schema.Types.ObjectId, ref:"Products", required: true },
        qltyprice: { type: Number, required: true },
        quantity: { type: Number, required: true },
    }],
    paymentStatus: { type: String, enum: ["pending", "paid", "failed", "cancelled", "expired"], default: "pending", required: true },
    stripeSessionId: { type: String, required: true },
    status: { type: String, enum: ["Pending", "Cancelled", "Delivered"], default: "Pending", required: true },
    total: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now }
});

if (models.Orders) {
    delete models.Orders;
}

export default model("Orders", OrdersSchema);

// export default mongoose.models.Orders || model("Orders", OrdersSchema)
//  status: { type: String, enum: ["pending", "shipped", "delivered"], default: "pending" }