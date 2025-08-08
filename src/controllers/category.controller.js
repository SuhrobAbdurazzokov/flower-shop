import { BaseController } from "./base.controller.js";
import Category from "../models/category.model.js";

class CategoryController extends BaseController {
    constructor() {
        super(Category, ["products"]);
    }
}

export default new CategoryController();
