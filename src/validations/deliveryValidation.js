import Joi from "joi";

class DeliveryValidation {
    create() {
        return Joi.object({
            address: Joi.string().required(),
        });
    }
}

export default new DeliveryValidation();
