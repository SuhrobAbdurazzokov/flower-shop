import { BaseController } from "./base.controller.js";
import Delivery from "../models/delivery.model.js";
import Order from "../models/order.model.js";
import { successRes } from "../utils/successRes.js";
import { AppError } from "../error/AppError.js";

class DeliveryController extends BaseController {
    constructor() {
        super(Delivery);
    }

    async createDelivery(req, res, next) {
        try {
            const { orderId, address } = req.body;
            await BaseController.checkById(Order, orderId);
            if (!address) {
                throw new AppError("Address is required", 400);
            }
            const delivery = await Delivery.create({
                ...req.body, orderId,
            });

            return successRes(res, delivery, 201);
        } catch (error) {
            next(error);
        }
    }
}

export default new DeliveryController();
