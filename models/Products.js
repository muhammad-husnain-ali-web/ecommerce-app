import mongoose from "mongoose"
const {Schema, model, models} = mongoose

const ProductsSchema = new Schema({
    productName: {type: String, required: true },
    images: {type: [String], required: true},
    description: {type: String, required: true},
    price: {type: Number, required: true},
    stock: {type: Number, min: 0, required: true},
    isActive: { type: Boolean, default: true },
    createdAt: {type: Date, default: Date.now}
});

if (models.Products) {
    delete models.Products;
}

export default model("Products", ProductsSchema);

// export default mongoose.models.Orders || model("Orders", OrdersSchema)