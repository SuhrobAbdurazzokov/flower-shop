import Joi from "joi";

class WalletValidation {
    create() {
        return Joi.object({
            orderId: Joi.string().required(),
            clientId: Joi.string().required(),

            cash: Joi.number().min(0).required(),
            cardNumber: Joi.number().required(),
        });
    }

    update() {
        return Joi.object({
            orderId: Joi.string().optional(),
            clientId: Joi.string().optional(),

            cash: Joi.number().min(0).optional(),

            cardNumber: Joi.number().optional(),
        });
    }
}

export default new WalletValidation();
