import Joi from "joi";

class ProductValidation {
    create() {
        return Joi.object({
            name: Joi.string().min(2).max(100).required(),
            price: Joi.number().required(),
            description: Joi.string().min(5).max(1000).required(),

            categoryId: Joi.string().required(),
            sallerId: Joi.string().required(),

            stock: Joi.number().integer().min(0).required(),

            color: Joi.string()
                .valid("white", "green", "blue", "yellow", "red")
                .optional(),

            discount: Joi.number().min(0).max(100).optional(),

            images: Joi.array().optional(),
        });
    }

    update() {
        return Joi.object({
            name: Joi.string().min(2).max(100).optional(),
            price: Joi.number().optional(),
            description: Joi.string().min(5).max(1000).optional(),

            categoryId: Joi.string().optional(),
            sallerId: Joi.string().optional(),

            stock: Joi.number().integer().min(0).optional(),

            color: Joi.string()
                .valid("white", "green", "blue", "yellow", "red")
                .optional(),

            discount: Joi.number().min(0).max(100).optional(),

            images: Joi.array().optional(),
        });
    }
}

export default new ProductValidation();
