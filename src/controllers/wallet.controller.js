import { BaseController } from "./base.controller.js";
import Wallet from "../models/wallet.model.js";
import { AppError } from "../error/AppError.js";
import { successRes } from "../utils/successRes.js";

class WalletController extends BaseController {
    constructor() {
        super(Wallet);
    }

    async createWallet(req, res, next) {
        try {
            const { sallerId } = req.body;

            const existing = await Wallet.findOne({ sallerId });
            if (existing) {
                throw new AppError(
                    "Wallet already exists for this saller",
                    400
                );
            }

            const wallet = await Wallet.create({
                ...req.body,
                sallerId,
            });

            return successRes(res, wallet, 201);
        } catch (error) {
            next(error);
        }
    }
}

export default new WalletController();
