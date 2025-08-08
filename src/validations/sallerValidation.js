import Joi from "joi";

class SallerValidation {
    static passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    create() {
        return Joi.object({
            fullName: Joi.string().min(3).max(100).required(),

            username: Joi.string().min(3).max(30).required(),

            hashedPassword: Joi.string().min(6).max(100).required(),

            email: Joi.string().email().required(),

            phoneNumber: Joi.string()
                .pattern(/^\+?[0-9]{9,15}$/)
                .required(),

            address: Joi.string().min(3).max(200).required(),

            walletId: Joi.string().optional(),

            role: Joi.string().valid("Saller", "Admin").optional(),
        });
    }

    update() {
        return Joi.object({
            fullName: Joi.string().min(3).max(100).optional(),

            username: Joi.string().min(3).max(30).optional(),

            hashedPassword: Joi.string().min(6).max(100).optional(),

            email: Joi.string().email().optional(),

            phoneNumber: Joi.string()
                .pattern(/^\+?[0-9]{9,15}$/)
                .optional(),

            address: Joi.string().min(3).max(200).optional(),

            walletId: Joi.string().optional(),
        });
    }

    signin() {
        return Joi.object({
            username: Joi.string(),
            password: Joi.string().optional(),
        });
    }

    forgetPassword() {
        return Joi.object({
            email: Joi.string().required(),
        });
    }

    password() {
        return Joi.object({
            oldPassword: Joi.string().required(),
            newPassword: Joi.string()
                .pattern(SallerValidation.passwordRegex)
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
            email: Joi.string().required(),
        });
    }
}
export default new SallerValidation();
