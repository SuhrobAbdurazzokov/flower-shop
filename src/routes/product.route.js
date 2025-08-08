import { Router } from "express";
import controller from "../controllers/product.controller.js";
import { uploadFile } from "../middlewares/file-upload.js";
import { AuthGuard } from "../guards/auth.guard.js";
import { RolesGuard } from "../guards/role.guard.js";
import { Roles } from "../const/index.js";
import { validate } from "../middlewares/validate.js";
import ProductValidation from "../validations/productValidation.js";

const router = Router();

router
    .post(
        "/",
        AuthGuard,
        RolesGuard(Roles.SALLER),
        uploadFile.array("images", 5),
        validate(ProductValidation.create),
        controller.createProduct
    )

    .get("/", controller.findAll)
    .get("/:id", controller.findById)

    .patch(
        "/:id",
        AuthGuard,
        RolesGuard(Roles.SALLER),
        uploadFile.array("images", 10),
        validate(ProductValidation.update),
        controller.updateProduct
    )

    .delete("/:id", AuthGuard, RolesGuard(Roles.SALLER), controller.delete);

export default router;
