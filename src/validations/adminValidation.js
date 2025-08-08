import Joi from "joi";

class AdminValidation {
    static passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    create() {
        return Joi.object({
            username: Joi.string().required().unique(),
            password: Joi.string()
                .pattern(AdminValidation.passwordRegex)
                .required(),
            email: Joi.string().email().required(),
        });
    }

    update() {
        return Joi.object({
            username: string().optional().unique(),
            password: Joi.string()
                .pattern(AdminValidation.passwordRegex)
                .optional(),
            email: Joi.string().email().optional(),
        });
    }

    signin() {
        return Joi.object({
            username: Joi.string(),
            password: Joi.string().optional(),
        });
    }

    update(data) {
        return Joi.object({
            username: Joi.string().optional(),
            email: Joi.string().email().optional(),
            password: Joi.string()
                .pattern(AdminValidation.passwordRegex)
                .optional(),
        });
    }

    password() {
        return Joi.object({
            oldPassword: Joi.string().required(),
            newPassword: Joi.string()
                .pattern(AdminValidation.passwordRegex)
                .required(),
        });
    }

    forgetPassword() {
        return Joi.object({
            email: Joi.string().required(),
        });
    }

    confirmPassword() {
        return Joi.object({
            email: Joi.string().required(),
            newPassword: Joi.string().required(),
        });
    }
    confirmOtp() {
        return Joi.object({
            email: Joi.string().email().required(),
        });
    }
}

export default new AdminValidation();
