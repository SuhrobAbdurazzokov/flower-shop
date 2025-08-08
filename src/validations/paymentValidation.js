import Joi from "joi";

class PaymentValidation {
    create() {
        return Joi.object({
            status: Joi.string()
                .valid("pending", "canseled", "complected")
                .required(),

            orderId: Joi.string().required(),
        });
    }

    updateStatus() {
        return Joi.object({
            status: Joi.string()
                .valid("pending", "canseled", "complected")
                .optional(),

            orderId: Joi.string().optional(),
        });
    }
}

export default new PaymentValidation();
