import { Router } from "express";
import controller from "../controllers/delivery.controller.js";
import { AuthGuard } from "../guards/auth.guard.js";

const router = Router();

router
    .post("/", AuthGuard, controller.createDelivery)
    .get("/", AuthGuard, controller.findAll)
    .get("/:id", AuthGuard, controller.findById);

export default router;
