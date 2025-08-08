import { Router } from "express";
import controller from "../controllers/wallet.controller.js";
import { AuthGuard } from "../guards/auth.guard.js";
import { validate } from "../middlewares/validate.js";
import WalletValidation from "../validations/walletValidation.js";

const router = Router();

router
    .post(
        "/",
        AuthGuard,
        validate(WalletValidation.create),
        controller.createWallet
    )
    .get("/", AuthGuard, controller.findAll)
    .get("/:id", AuthGuard, controller.findById);

export default router;
