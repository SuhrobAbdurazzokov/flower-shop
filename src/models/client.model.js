import { Schema, model } from "mongoose";
import { deviceSchema } from "./device.model.js";

const clientSchema = new Schema({
    fullName: { type: String, required: true },
    username: { type: String, unique: true, required: true },
    address: { type: String, required: true }, // qaysi shahardan ko'p buyurtma bo'layotgani (statistika uchun)
    email: { type: String, unique: true, required: true },
    hashedPassword: { type: String, required: true },
    phoneNumber: { type: String, unqiue: true, required: true },
    devices: [deviceSchema],
    role: { type: String, default: "Saller" },
});

clientSchema.virtual("orders", {
    ref: "Order",
    localField: "_id",
    foreignField: "clientId",
});

const Client = model("Client", clientSchema);

export default Client;
