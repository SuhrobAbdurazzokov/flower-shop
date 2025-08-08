import Joi from "joi";

class ClientValidation {
    create() {
        return Joi.object({
            fullName: Joi.string().min(3).max(100).required(),
            username: Joi.string().alphanum().min(3).max(30).required(),
            address: Joi.string().min(3).max(200).required(),
            email: Joi.string().email().required(),
            hashedPassword: Joi.string().min(6).required(),
            phoneNumber: Joi.string()
                .pattern(/^\+?[0-9]{9,15}$/)
                .required(),
            devices: Joi.array()
                .items(
                    Joi.object({
                        deviceId: Joi.string().required(),
                        deviceType: Joi.string()
                            .valid("mobile", "tablet", "desktop")
                            .required(),
                        isActive: Joi.boolean().default(true),
                    })
                )
                .optional(),
            role: Joi.string().valid("Saller", "Admin", "User").optional(),
        });
    }

    update() {
        return Joi.object({
            fullName: Joi.string().min(3).max(100).optional(),
            username: Joi.string().alphanum().min(3).max(30).optional(),
            address: Joi.string().min(3).max(200).optional(),
            email: Joi.string().email().optional(),
            hashedPassword: Joi.string().min(6).optional(),
            phoneNumber: Joi.string()
                .pattern(/^\+?[0-9]{9,15}$/)
                .optional(),
            devices: Joi.array()
                .items(
                    Joi.object({
                        deviceId: Joi.string().required(),
                        deviceType: Joi.string()
                            .valid("mobile", "tablet", "desktop")
                            .required(),
                        isActive: Joi.boolean().default(true),
                    })
                )
                .optional(),
            role: Joi.string().valid("Saller", "Admin", "User").optional(),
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
    confirmPassword() {
        return Joi.object({
            email: Joi.string().required(),
            newPassword: Joi.string().required(),
        });
    }
}

export default new ClientValidation();
