import mongoose from "mongoose"
const { Schema, model, models } = mongoose

const UsersSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user", required: true },
    isVerified: { type: Boolean, default: false },
    otp: { type: String }, // store hashed otp
    otpExpiry: { type: Date },
    resendAllowedAfter: { type: Date },
    purpose: { type: String, enum: ["register", "login", "forgot-password"], default: "register", required: true },
    createdAt: { type: Date, default: Date.now }
});

if (models.Users) {
    delete models.Users;
}

export default model("Users", UsersSchema);

// export default mongoose.models.Orders || model("Orders", OrdersSchema)