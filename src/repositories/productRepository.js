import { db } from "../config/db.js";

export class ProductRepository {

    static async getAll() {
        const [rows] = await db.query("SELECT * FROM products");
        return rows;
    }

    static async create(product) {
        const { name, price, description } = product;
        const [result] = await db.query(
            "INSERT INTO products (name, price, description) VALUES (?, ?, ?)",
            [name, price, description]
        );
        return { id: result.insertId, ...product };
    }

    static async getById(id) {
        const [rows] = await db.query("SELECT * FROM products WHERE id = ?", [id]);
        if (rows.length === 0) {
            throw new Error("Product not found");
        }
        return rows[0];
    }

    static async update(id, product) {
        const { name, price, description } = product;
        const [result] = await db.query(
            "UPDATE products SET name = ?, price = ?, description = ? WHERE id = ?",
            [name, price, description, id]
        );
        if (result.affectedRows === 0) {
            throw new Error("Product not found");
        }
        return { id, ...product };
    }

    static async delete(id) {
        const [result] = await db.query("DELETE FROM products WHERE id = ?", [id]);
        if (result.affectedRows === 0) {
            throw new Error("Product not found");
        }
        return true;
    }
}
