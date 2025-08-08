import { Schema, model } from "mongoose";

const walletSchema = new Schema({
    orderId: { type: Schema.Types.ObjectId, ref: "Order" },
    clientId: { type: Schema.Types.ObjectId, ref: "Client" },
    cash: { type: Number, required: true },
    cardNumber: { type: Number, unique: true, required: true },
});

const Wallet = model("Wallet", walletSchema);
export default Wallet;
