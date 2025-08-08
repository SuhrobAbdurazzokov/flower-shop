import { Router } from "express";
import adminRouter from "./admin.route.js";
import sallerRouter from "./saller.route.js";
import clientRouter from "./client.route.js";
import categoryRouter from "./category.route.js";
import productRouter from "./product.route.js";
import orderRouter from "./order.route.js";
import walletRouter from "./wallet.route.js";
import deliveryRouter from "./delivery.route.js";
import paymentRouter from "./payment.route.js";
import { pageError } from "../error/pageNotFound.js";

const router = Router();

router
    .use("/admin", adminRouter)
    .use("/saller", sallerRouter)
    .use("/client", clientRouter)
    .use("/category", categoryRouter)
    .use("/product", productRouter)
    .use("/order", orderRouter)
    .use("/wallet", walletRouter)
    .use("/delivery", deliveryRouter)
    .use("/payment", paymentRouter)
    
    .use(pageError);

export default router;
