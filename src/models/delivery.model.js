import { Schema, model } from "mongoose";

const deliverySchema = new Schema({
    address: { type: String, required: true },
    orderId: { type: Schema.Types.ObjectId, ref: "Order" },
});

const Delivery = model("Delivery", deliverySchema);

export default Delivery;
