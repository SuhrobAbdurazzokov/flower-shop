import { Router } from "express";
import controller from "../controllers/order.controller.js";
import { AuthGuard } from "../guards/auth.guard.js";
import { RolesGuard } from "../guards/role.guard.js";
import { Roles } from "../const/index.js";

const router = Router();

router
    .post("/", AuthGuard, RolesGuard(Roles.CLIENT), controller.createOrder)

    .get(
        "/",
        AuthGuard,
        RolesGuard(Roles.SALLER, Roles.SUPERADMIN),
        controller.findAll
    )

    .get(
        "/:id",
        AuthGuard,
        RolesGuard(Roles.SALLER, Roles.SUPERADMIN),
        controller.findById
    )

    .patch("/:id", AuthGuard, RolesGuard(Roles.SALLER), controller.update)

    .delete("/:id", AuthGuard, RolesGuard(Roles.SALLER), controller.delete);

export default router;
