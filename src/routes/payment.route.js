import { Router } from "express";
import controller from "../controllers/payment.controller.js";
import { validate } from "../middlewares/validate.js";
import PaymentValidation from "../validations/paymentValidation.js";
import { AuthGuard } from "../guards/auth.guard.js";

const router = Router();

router
    .post(
        "/",
        AuthGuard,
        validate(PaymentValidation.create),
        controller.createPayment
    )

    .patch(
        "/:orderId",
        AuthGuard,
        validate(PaymentValidation.updateStatus),
        controller.updatePaymentStatus
    );

export default router;
