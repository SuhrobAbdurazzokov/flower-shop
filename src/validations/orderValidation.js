import Joi from "joi";

class OrderValidation {
    create() {
        return Joi.object({
            quantity: Joi.number().min(1).required(),
            totalPrice: Joi.number().required(),
            clientId: Joi.string().required(),
            productId: Joi.string().required(),
        });
    }

    update() {
        return Joi.object({
            quantity: Joi.number().min(1).optional(),
            totalPrice: Joi.number().optional(),
            clientId: Joi.string().optional(),
            productId: Joi.string().optional(),
        });
    }
}

export default new OrderValidation();
