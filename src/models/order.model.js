import { Schema, model } from "mongoose";

const orderSchema = new Schema({
    quantity: { type: Number, requried: true },
    totalPrice: { type: Number, required: true },
    clientId: { type: Schema.Types.ObjectId, ref: "Client" },
    productId: { type: Schema.Types.ObjectId, ref: "Product" },
});

const Order = model("Order", orderSchema);

export default Order;
