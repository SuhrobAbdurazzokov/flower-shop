import { Router } from "express";
import controller from "../controllers/saller.controller.js";
import { requestLimit } from "../utils/request-limit.js";
import { AuthGuard } from "../guards/auth.guard.js";
import { RolesGuard } from "../guards/role.guard.js";
import { Roles } from "../const/index.js";

const router = Router();

router
    .post("/signin", requestLimit(10, 5), controller.signIn)

    .post("/logout", controller.logout)

    .patch("/forget-password", controller.forgetPassword)

    .patch("/confirm-otp", controller.confirmOtp)

    .patch("/confirm-password", controller.confirmPassword)

    .post("/", AuthGuard, RolesGuard(Roles.ADMIN), controller.createSaller)

    .patch(
        "/:id",
        AuthGuard,
        RolesGuard(Roles.SALLER, "ID"),
        controller.updateAdminAndSaller
    )

    .patch(
        "/password/:id",
        AuthGuard,
        RolesGuard(Roles.SALLER, "ID"),
        controller.updatePasswordForAdminAndSaller
    )

    .get(
        "/",
        AuthGuard,
        RolesGuard(Roles.ADMIN, Roles.SUPERADMIN),
        controller.findAll
    )

    .get("/:id", AuthGuard, RolesGuard(Roles.SALLER, "ID"), controller.findById)

    .delete("/:id", AuthGuard, RolesGuard(Roles.SUPERADMIN), controller.delete);

export default router;
