import Payment from "../models/payment.model.js";
import Order from "../models/order.model.js";
import { AppError } from "../error/AppError.js";
import { successRes } from "../utils/successRes.js";

class PaymentController {
    async createPayment(req, res, next) {
        try {
            const { orderId, status } = req.body;

            const order = await Order.findById(orderId);
            if (!order) throw new AppError("Order not found", 404);

            const payment = await Payment.create({ orderId, status });

            return successRes(res, {
                data: payment,
                message: "Payment created",
            });
        } catch (error) {
            next(error);
        }
    }

    async updatePaymentStatus(req, res, next) {
        try {
            const { orderId } = req.params;
            const { status } = req.body;

            const payment = await Payment.findOneAndUpdate(
                { orderId },
                { status },
                { new: true }
            );

            if (!payment) throw new AppError("Payment not found", 404);

            return successRes(res, {
                data: payment,
                message: "Payment status updated",
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new PaymentController();
