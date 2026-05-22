import { baseController } from "./baseController.js";
import { productService } from "../services/productService.js";

export class ProductController extends baseController {

    async getAll(req, res) {
        try {
            const products = await productService.getAll();
            return this.ok(res, products, "Products retrieved");
        } catch (error) {
            return this.serverError(res, error);
        }
    }

    async create(req, res) {
        try {
            const product = await productService.create(req.body);
            return this.created(res, product, "Product created");
        } catch (error) {
            return this.serverError(res, error);
        }
    }

    async getById(req, res) {
        try {
            const id = Number(req.params.id);
            if (isNaN(id)) {
                return this.badRequest(res, "Invalid ID");
            }
            const product = await productService.getById(id);
            return this.ok(res, product, "Product found");
        } catch (error) {
            return this.serverError(res, error);
        }
    }

    async update(req, res) {
        try {
            const id = Number(req.params.id);
            if (isNaN(id)) {
                return this.badRequest(res, "Invalid ID");
            }
            const product = await productService.update(id, req.body);
            return this.ok(res, product, "Product updated");
        } catch (error) {
            return this.serverError(res, error);
        }
    }

    async delete(req, res) {
        try {
            const id = Number(req.params.id);
            if (isNaN(id)) {
                return this.badRequest(res, "Invalid ID");
            }
            await productService.delete(id);
            return this.ok(res, null, "Product deleted");
        } catch (error) {
            return this.serverError(res, error);
        }
    }
}