import Joi from "joi";

class CategoryValidation {
    create() {
        return Joi.object({
            name: Joi.string().required(),
            description: Joi.string(),
        });
    }

    update() {
        return Joi.object({
            name: Joi.string().optional(),
            description: Joi.string(),
        });
    }
}

export default new CategoryValidation();
