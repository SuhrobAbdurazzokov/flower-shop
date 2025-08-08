import { Schema, model } from "mongoose";

const categorySchema = new Schema(
    {
        name: { type: String, unique: true, required: true },
        description: { type: String },
    },
    { virtuals: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

categorySchema.virtual("products", {
    ref: "Product",
    localField: "_id",
    foreignField: "categoryId",
});

const Category = model("Category", categorySchema);

export default Category;
