import mongoose, { Schema, model } from "mongoose";

const productSchema = new Schema(
    {
        name: { type: String, required: true },
        price: { type: Number, requried: true },
        description: { type: String, required: true }, // gul haqida ma'lumot kiritilishi shart
        categoryId: { type: Schema.Types.ObjectId, ref: "Category" },
        sallerId: { type: Schema.Types.ObjectId, ref: "Saller" },
        stock: { type: Number, required: true }, // gul nechta qolganligi (soni)
        color: {
            type: String,
            enum: ["white", "green", "blue", "yellow", "red"],
        }, // qaysi rangdagi gul ko'p sotilyotgani (statistika uchun)
        discount: { type: Number, required: false }, // gul chegirmasi
        images: { type: [] },
    },
    { timestamps: true, versionKey: false }
);

const Product = model("Product", productSchema);

export default Product;
