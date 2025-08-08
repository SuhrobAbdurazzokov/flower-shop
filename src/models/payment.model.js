import { Schema, model } from "mongoose";

const paymentSchema = new Schema({
    status: { type: String, enum: ["pending", "canseled", "complected"] },
    orderId: { type: Schema.Types.ObjectId, ref: "Order" },
});

const Payment = model("Payment", paymentSchema);
export default Payment;
