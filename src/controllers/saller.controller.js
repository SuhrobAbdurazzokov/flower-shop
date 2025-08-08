import { BaseController } from "./base.controller.js";
import Saller from "../models/saller.model.js";
import { AppError } from "../error/AppError.js";
import crypto from "../utils/Crypto.js";
import { successRes } from "../utils/successRes.js";

class SallerController extends BaseController {
    constructor() {
        super(Saller);
    }

    async createSaller(req, res, next) {
        try {
            const { username, email, phoneNumber, password } = req.body;
            const existsUsername = await Saller.findOne({ username });

            if (existsUsername) {
                throw new AppError("Username already exists", 409);
            }

            const existsEmail = await Saller.findOne({ email });
            if (existsEmail) {
                throw new AppError("Email already exists", 409);
            }

            const existsPhoneNumber = await Saller.findOne({ phoneNumber });
            if (existsPhoneNumber) {
                throw new AppError("phone number already exists", 409);
            }

            const hashedPassword = await crypto.encrypt(password);
            delete req.body?.password;

            const saller = await Saller.create({
                ...req.body,
                email,
                username,
                phoneNumber,
                hashedPassword,
            });

            return successRes(res, saller, 201);
        } catch (error) {
            next(error);
        }
    }
}

export default new SallerController();
