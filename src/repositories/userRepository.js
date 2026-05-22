// This file is deprecated - use productRepository.js instead
// Kept for reference only

import { db } from "../config/db.js";

export class UserRepository {

    static async getAll() {
        const [rows] = await db.query("SELECT * FROM users");
        return rows;
    }
}