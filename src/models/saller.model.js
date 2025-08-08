import mongoose, { Schema, model } from "mongoose";
import { deviceSchema } from "./device.model.js";

const sallerSchema = new Schema(
    {
        fullName: { type: String, required: true },
        username: { type: String, unique: true, required: true },
        hashedPassword: { type: String, required: true },
        email: { type: String, unique: true, required: true },
        phoneNumber: { type: String, unique: true, requried: true },
        address: { type: String, required: true },
        walletId: { type: Schema.Types.ObjectId, ref: "Wallet" },
        role: { type: String, default: "SALLER" },
        devices: [deviceSchema],
    },
    { timestamps: true, toJSON: { virtuals: true }, toJSON: { virtuals: true } }
);

sallerSchema.virtual("products", {
    ref: "Product",
    localField: "_id",
    foreignField: "sallerId",
});

const Saller = model("Saller", sallerSchema);

export default Saller;
