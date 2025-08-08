import controller from "../controllers/category.controller.js";
import { Router } from "express";
import { AuthGuard } from "../guards/auth.guard.js";
import { RolesGuard } from "../guards/role.guard.js";
import { Roles } from "../const/index.js";
import CategoryValidation from "../validations/categoryValidation.js";
import { validate } from "../middlewares/validate.js";

const router = Router();

router
    .post(
        "/",
        AuthGuard,
        RolesGuard(Roles.SALLER),
        validate(CategoryValidation.create),
        controller.create
    )
    .get("/", controller.findAll)
    .get("/:id", controller.findById)
    .patch("/:id", AuthGuard, RolesGuard(Roles.SALLER, "ID"), controller.update)
    .delete(
        "/:id",
        AuthGuard,
        RolesGuard(Roles.SALLER, "ID"),
        controller.delete
    );

export default router;
