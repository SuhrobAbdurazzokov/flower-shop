import { isValidObjectId } from "mongoose";
import { AppError } from "../error/AppError.js";
import { successRes } from "../utils/successRes.js";
import { sendOtpToMail } from "../utils/send-mail.js";
import Redis from "../utils/Redis.js";
import { generateOtp } from "../utils/generate-otp.js";
import config from "../config/index.js";
import crypto from "../utils/Crypto.js";
import token from "../utils/Token.js";

export class BaseController {
    constructor(model, populateFields = []) {
        this.model = model;
        this.populateFields = populateFields;
    }

    create = async (req, res, next) => {
        try {
            const data = await this.model.create(req.body);
            return successRes(res, data);
        } catch (error) {
            next(error);
        }
    };

    findAll = async (_, res, next) => {
        try {
            const fields = this.populateFields;
            let query = this.model.find();

            if (fields?.length) {
                fields.forEach((field) => query.populate(field));
            }

            const data = await query.exec();

            return successRes(res, data);
        } catch (error) {
            next(error);
        }
    };

    findById = async (req, res, next) => {
        try {
            const id = req.params?.id;
            await BaseController.checkById(this.model, id);
            const fields = this.populateFields;
            let query = this.model.findById(id);

            if (fields?.length) {
                fields.forEach((field) => query.populate(field));
            }

            const data = await query.exec();
            return successRes(res, data);
        } catch (error) {
            next(error);
        }
    };

    update = async (req, res, next) => {
        try {
            const id = req.params?.id;
            await BaseController.checkById(this.model, id);
            const data = await this.model.findByIdAndUpdate(id, req.body, {
                new: true,
            });
            if (!data) {
                throw new AppError("Not found", 404);
            }
            return successRes(res, data);
        } catch (error) {
            next(error);
        }
    };

    delete = async (req, res, next) => {
        try {
            const id = req.params?.id;
            await BaseController.checkById(this.model, id);
            const data = await this.model.findByIdAndDelete(id);
            if (!data) {
                throw new AppError("Not found", 404);
            }
            return successRes(res, {});
        } catch (error) {
            next(error);
        }
    };

    static async checkById(schema, id) {
        if (!isValidObjectId(id)) {
            throw new AppError("Invalid object id", 409);
        }

        const data = await schema.findById(id);
        if (!data) {
            throw new AppError("Not found", 404);
        }

        return data;
    }

    updateAdminAndSaller = async (req, res, next) => {
        try {
            const id = req.params?.id;
            const data = await BaseController.checkById(this.model, id);

            const { email, username, password } = req.body;

            if (username) {
                const exists = await this.model.findOne({ username });
                if (exists && exists._id.toString() !== id) {
                    throw new AppError("This username already exists", 409);
                }
            }

            const updatedBody = { ...req.body };

            if (password) {
                if (req.user?.role !== data?.role) {
                    throw new AppError("No access to change password", 403);
                }

                const hashedPassword = await crypto.encrypt(password);
                updatedBody.hashedPassword = hashedPassword;
                delete updatedBody.password;
            }

            const updatedData = await this.model.findByIdAndUpdate(
                id,
                updatedBody,
                { new: true }
            );

            return successRes(res, updatedData);
        } catch (error) {
            next(error);
        }
    };

    updatePasswordForAdminAndSaller = async (req, res, next) => {
        try {
            const id = req.params?.id;

            const data = await BaseController.checkById(this.model, id);

            const { oldPassword, newPassword } = req.body;

            if (!oldPassword || !newPassword) {
                throw new AppError("Old and new passwords are required", 400);
            }

            const isMatchPass = await crypto.decrypt(
                oldPassword,
                data.hashedPassword
            );
            if (!isMatchPass) {
                throw new AppError("Old password is incorrect", 400);
            }

            const hashedPassword = await crypto.encrypt(newPassword);

            const updatedData = await this.model.findByIdAndUpdate(
                id,
                { hashedPassword },
                { new: true }
            );

            const result = updatedData.toObject();
            delete result.hashedPassword;

            return successRes(res, result);
        } catch (error) {
            next(error);
        }
    };

    signIn = async (req, res, next) => {
        try {
            const { username, password } = req.body;

            const data = await this.model.findOne({ username });
            if (!data) {
                throw new AppError("Username or password incorrect", 401);
            }
            const isMatchPass = await crypto.decrypt(
                password,
                data.hashedPassword
            );

            if (!isMatchPass) {
                throw new AppError("Username or password incorsrect", 401);
            }

            const payload = {
                id: data._id,
                isActive: data.isActive ?? "",
                role: data.role,
            };

            const accessToken = token.generateAccessToken(payload);
            const refreshToken = token.generateRefreshToken(payload);
            token.writeToCookie(
                res,
                config.TOKEN.REFRESH_TOKEN_KEY,
                refreshToken,
                60
            );

            return successRes(res, {
                token: accessToken,
                data,
            });
        } catch (error) {
            next(error);
        }
    };

    generateNewToken = async (req, res, next) => {
        try {
            const refreshToken = req.cookie?.refreshTokenAdmin;

            if (!refreshToken) {
                throw new AppError("Refresh token expire", 401);
            }

            const verifiedToken = token.verifyToken(
                refreshToken,
                config.TOKEN.REFRESH_TOKEN_KEY
            );

            if (!verifiedToken) {
                throw new AppError("Refresh token expire", 401);
            }

            const data = await this.model.findOne(verifiedToken?.id);
            if (!data) {
                throw new AppError("Forbidden user", 403);
            }

            const payload = {
                id: data._id,
                isActive: data.isActive ?? "",
                role: data.role,
            };

            const accessToken = token.generateAccessToken(payload);

            return successRes(res, {
                accessToken,
            });
        } catch (error) {
            next(error);
        }
    };

    logout = async (req, res, next) => {
        try {
            const refreshToken = req.cookie?.refreshTokenAdmin;

            if (!refreshToken) {
                throw new AppError("Refresh token expire", 401);
            }

            const verifiedToken = token.verifyToken(
                refreshToken,
                config.TOKEN.REFRESH_TOKEN_KEY
            );

            if (!verifiedToken) {
                throw new AppError("Refresh token expire", 401);
            }

            const data = await this.model.findOne(verifiedToken?.id);
            if (!data) {
                throw new AppError("Forbidden user", 403);
            }

            res.clearCookie(config.TOKEN.REFRESH_TOKEN_KEY);

            return successRes(res, {});
        } catch (error) {
            next(error);
        }
    };

    forgetPassword = async (req, res, next) => {
        try {
            const { email } = req.body;

            const data = await this.model.findOne({ email });
            if (!data) {
                throw new AppError("Not found email address", 404);
            }

            const otp = generateOtp();
            sendOtpToMail(email, otp);

            Redis.setData(email, otp);

            return successRes(res, {
                otp,
                message: "Otp send to email",
                email,
                time: "5 minutes",
            });
        } catch (error) {
            next(error);
        }
    };

    confirmOtp = async (req, res, next) => {
        try {
            const { email, otp } = req.body;
            const checkOtp = await Redis.getData(email);

            if (checkOtp !== otp) {
                throw new AppError("OTP incorrect or expire", 400);
            }

            Redis.deleteData(email);

            return successRes(res, {
                confitmUrl: config.CONFIRM_PASSWORD_URL,
                requestMethod: "PATCH",
                email,
            });
        } catch (error) {
            next(error);
        }
    };

    confirmPassword = async (req, res, next) => {
        try {
            const { email, newPassword } = req.body;
            const data = await this.model.findOne({ email });

            if (!email) {
                throw new AppError("Not found email address", 404);
            }

            const hashedPassword = await crypto.encrypt(newPassword);
            const updated = await this.model.findByIdAndUpdate(
                data._id,
                { newPassword },
                { new: true }
            );

            return successRes(res, hashedPassword);
        } catch (error) {
            next(error);
        }
    };
}
