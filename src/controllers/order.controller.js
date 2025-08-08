import { BaseController } from "./base.controller.js";
import Order from "../models/order.model.js";
import Client from "../models/client.model.js";
import Product from "../models/product.model.js";
import { successRes } from "../utils/successRes.js";

class OrderController extends BaseController {
    constructor() {
        super(Order);
    }

    async createOrder(req, res, next) {
        try {
            const { clientId, productId, quantity } = req.body;
            await BaseController.checkById(Client, clientId);
            const product = await BaseController.checkById(Product, productId);

            const totalPrice = product.price * quantity;
            const newOrder = await Order.create({
                clientId,
                productId,
                quantity,
                totalPrice,
            });

            return successRes(res, newOrder, 201);
        } catch (error) {
            next(error);
        }
    }
}

export default new OrderController();
