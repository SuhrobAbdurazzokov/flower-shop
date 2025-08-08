import { Router } from "express";
import controller from "../controllers/admin.controller.js";
import { requestLimit } from "../utils/request-limit.js";
import { validate } from "../middlewares/validate.js";
import AdminValidation from "../validations/adminValidation.js";
import { AuthGuard } from "../guards/auth.guard.js";
import { RolesGuard } from "../guards/role.guard.js";
import { Roles } from "../const/index.js";

const router = Router();

router
    .post(
        "/signin",
        requestLimit(10, 5),
        validate(AdminValidation.signin),
        controller.signIn
    )

    .post("/token", controller.generateNewToken)

    .post("/logout", controller.logout)

    .patch(
        "/forget-password",
        validate(AdminValidation.forgetPassword),
        controller.forgetPassword
    )

    .patch(
        "/confirm-otp",
        validate(AdminValidation.confirmOtp),
        controller.confirmOtp
    )

    .patch(
        "/confirm-password",
        validate(AdminValidation.confirmPassword),
        controller.confirmPassword
    )

    .post(
        "/",
        AuthGuard,
        RolesGuard(Roles.SUPERADMIN),
        requestLimit(10, 5),
        validate(AdminValidation.create),
        controller.createAdmin
    )

    .patch(
        "/:id",
        AuthGuard,
        RolesGuard(Roles.SUPERADMIN, "ID"),
        controller.updateAdminAndSaller
    )

    .patch(
        "/password/:id",
        AuthGuard,
        RolesGuard(Roles.SUPERADMIN, "ID"),
        controller.updatePasswordForAdminAndSaller
    )

    .get("/", AuthGuard, RolesGuard(Roles.SUPERADMIN), controller.findAll)
    .get(
        "/:id",
        AuthGuard,
        RolesGuard(Roles.SUPERADMIN, "ID"),
        controller.findById
    )
    .delete(
        "/:id",
        AuthGuard,
        RolesGuard(Roles.SUPERADMIN, "ID"),
        controller.delete
    );

export default router;
