import { BaseController } from "./base.controller.js";
import Product from "../models/product.model.js";
import { AppError } from "../error/AppError.js";
import { successRes } from "../utils/successRes.js";

class ProductController extends BaseController {
    constructor() {
        super(Product);
    }

    async createProduct(req, res, next) {
        try {
            const {
                name,
                price,
                description,
                categoryId,
                sallerId,
                stock,
                color,
                discount,
            } = req.body;

            const images = req.files?.map((file) => file.filename) || [];

            if (
                !name ||
                !price ||
                !categoryId ||
                !sallerId ||
                !stock ||
                !color ||
                images.length === 0
            ) {
                throw new AppError("Required fields are missinggg", 400);
            }

            const newProduct = await Product.create({
                name,
                price,
                description,
                categoryId,
                sallerId,
                stock,
                color,
                discount,
                images: JSON.stringify(images),
            });

            return successRes(res, {
                data: newProduct,
            });
        } catch (error) {
            next(error);
        }
    }

    async updateProduct(req, res, next) {
        try {
            const { id } = req.params;

            const product = await Product.findById(id);
            if (!product) {
                throw new AppError("Product not found", 404);
            }

            const {
                name,
                price,
                description,
                categoryId,
                sallerId,
                stock,
                color,
                discount,
            } = req.body;

            let currentImages = [];

            if (product.images) {
                currentImages = JSON.parse(product.images);
            }

            const newImages = req.files?.map((file) => file.filename) || [];

            const updatedImages =
                newImages.length > 0 ? newImages : currentImages;

            const updated = await product.updateOne({
                name: name ?? product.name,
                price: price ?? product.price,
                description: description ?? product.description,
                categoryId: categoryId ?? product.categoryId,
                sallerId: sallerId ?? product.sallerId,
                stock: stock ?? product.stock,
                color: color ?? product.color,
                discount: discount ?? product.discount,
                images: JSON.stringify(updatedImages),
            });

            return successRes(res, updated, 201);
        } catch (error) {
            next(error);
        }
    }
}

export default new ProductController();
