import { Router } from "express";
import controller from "../controllers/client.controller.js";
import { validate } from "../middlewares/validate.js";
import ClientValidation from "../validations/clientValidation.js";
import { AuthGuard } from "../guards/auth.guard.js";
import { RolesGuard } from "../guards/role.guard.js";
import { Roles } from "../const/index.js";

const router = Router();

router
    .post("/register", validate(ClientValidation.create), controller.register)
    .post("/signin", validate(ClientValidation.signin), controller.signIn)
    .patch(
        "/forget-password",
        validate(ClientValidation.forgetPassword),
        controller.forgetPassword
    )

    .post("/logout", controller.logout)

    .patch("/confirm-otp", controller.confirmOtp)
    .patch(
        "/confirm-password",
        validate(ClientValidation.confirmPassword),
        controller.confirmPassword
    )
    .patch(
        "/:id",
        AuthGuard,
        RolesGuard(Roles.SUPERADMIN, "ID"),
        controller.updateClient
    )

    .get("/", AuthGuard, RolesGuard(Roles.SUPERADMIN, "ID"), controller.findAll)
    .get(
        "/:id",
        AuthGuard,
        RolesGuard(Roles.SUPERADMIN, "ID"),
        controller.findById
    )
    .delete(
        "/:id",
        AuthGuard,
        RolesGuard("SUPERADMIN", "ID"),
        controller.delete
    );

export default router;
