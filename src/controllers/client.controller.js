import Client from "../models/client.model.js";
import { BaseController } from "./base.controller.js";
import { generateOtp } from "../utils/generate-otp.js";
import { sendOtpToMail } from "../utils/send-mail.js";
import redis from "../utils/Redis.js";
import crypto from "../utils/Crypto.js";
import { successRes } from "../utils/successRes.js";
import { AppError } from "../error/AppError.js";
import { join } from "path";
import { existsSync, unlinkSync } from "fs";

class ClientController extends BaseController {
    constructor() {
        super(Client, ["orders"]);
    }

    async register(req, res, next) {
        try {
            const { email, phoneNumber, password } = req.body;

            const existsEmail = await Client.findOne({ email });
            if (existsEmail)
                throw new AppError("This email already exists", 409);

            const existsPhone = await Client.findOne({ phoneNumber });
            if (existsPhone)
                throw new AppError("Phone number already exists", 409);

            const hashedPassword = await crypto.encrypt(password);
            const OTP = generateOtp();

            sendOtpToMail(email, OTP);

            await redis.setData(
                email,
                JSON.stringify({
                    otp: OTP,
                    clientInfo: {
                        ...req.body,
                        hashedPassword,
                        imageUrl: `/uploads/images/${req.file?.filename ?? ""}`,
                    },
                })
            );

            return successRes(res, {
                email,
                OTP,
                expirin: "5 minutes",
                confirmOTP: "localhost:3000/api/client/confirm-otp",
                requestMethod: "PATCH",
            });
        } catch (error) {
            next(error);
        }
    }

    async updateClient(req, res, next) {
        try {
            const id = req.params?.id;
            const client = await BaseController.checkById(Client, id);

            const { phoneNumber, email } = req.body;

            if (phoneNumber && phoneNumber !== client.phoneNumber) {
                const exists = await Client.findOne({ phoneNumber });
                if (exists)
                    throw new AppError("Phone number already exists", 409);
            }

            let isEmailChanged = false;
            if (email && email !== client.email) {
                isEmailChanged = true;
                const exists = await Client.findOne({ email });
                if (exists) throw new AppError("Email already exists", 409);
            }

            let imageUrl = client.imageUrl;
            if (req.file?.filename) {
                const oldPath = join(
                    process.cwd(),
                    "uploads/images",
                    client.imageUrl?.split("/").pop()
                );
                if (existsSync(oldPath)) unlinkSync(oldPath);

                imageUrl = `/uploads/images/${req.file.filename}`;
            }

            if (isEmailChanged) {
                const OTP = generateOtp();

                sendOtpToMail(email, OTP);

                await redis.setData(
                    email,
                    JSON.stringify({
                        otp: OTP,
                        id,
                        clientInfo: {
                            ...req.body,
                            imageUrl,
                        },
                    })
                );

                return successRes(res, {
                    email,
                    expirin: "3 minutes",
                    confirmOTP: "localhost:3000/api/client/confirm-otp",
                    requestMethod: "PATCH",
                });
            }

            const updatedClient = await Client.findByIdAndUpdate(
                id,
                {
                    ...req.body,
                    imageUrl,
                },
                { new: true }
            );

            return successRes(res, updatedClient);
        } catch (error) {
            next(error);
        }
    }

    async updatePasswordforClient(req, res, next) {
        try {
            const id = req.params.id;

            const client = await BaseController.checkById(Client, id);

            const { oldPassword, newPassword } = req.body;

            const isMatchedPassword = await crypto.decrypt(
                oldPassword,
                client.hashedPassword
            );
            if (!isMatchedPassword) {
                throw new AppError("Incorrect old password", 400);
            }

            const hashedPassword = await crypto.encrypt(newPassword);

            const updatedClient = await Client.findByIdAndUpdate(
                id,
                { hashedPassword },
                { new: true }
            );

            return successRes(res, updatedClient);
        } catch (error) {
            next(error);
        }
    }
}

export default new ClientController();
