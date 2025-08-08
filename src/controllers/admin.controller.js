import { BaseController } from "./base.controller.js";
import Admin from "../models/admin.model.js";
import { successRes } from "../utils/successRes.js";
import { AppError } from "../error/AppError.js";
import crypto from "../utils/Crypto.js";

class AdminController extends BaseController {
    constructor() {
        super(Admin);
    }

    async createAdmin(req, res, next) {
        try {
            const body = req.body; // buni 2 ta joyda ishlatayotganimiz uchun o'zgaruvchiga ovoldim
            const { username, email } = body;
            const existsUsername = await Admin.findOne({ username });
            if (existsUsername) {
                throw new AppError("This username already exists", 409);
            }

            const existsEmail = await Admin.findOne({ email });

            if (existsEmail) {
                throw new AppError("This email already exists", 409);
            }

            const admin = await Admin.create(body);
            return successRes(res, admin, 201);
        } catch (error) {
            next(error);
        }
    }
    
}

export default new AdminController();
