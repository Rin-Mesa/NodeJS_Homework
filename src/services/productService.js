import { ProductRepository } from "../repositories/productRepository.js";

export class productService {
    static async getAll() {
        return await ProductRepository.getAll();
    }

    static async create(product) {
        return await ProductRepository.create(product);
    }

    static async getById(id) {
        return await ProductRepository.getById(id);
    }

    static async update(id, product) {
        return await ProductRepository.update(id, product);
    }

    static async delete(id) {
        return await ProductRepository.delete(id);
    }

    // static async getById(id: number) {
    //     const user = await UserModel.findUserById(id);

    //     if (!user) {
    //         throw new Error("User not found");
    //     }

    //     return user;
    // }

    // static async create(user: CreateUserDTO) {
    //     const id = await UserModel.create(user);

    //     return {
    //         id,
    //         ...user
    //     };
    // }

    // static async update(id: number, user: CreateUserDTO) {
    //     const affected = await UserModel.update(id, user);

    //     if (affected === 0) {
    //         throw new Error("User not found");
    //     }

    //     return true;
    // }

    // static async delete(id: number) {
    //     const affected = await UserModel.delete(id);

    //     if (affected === 0) {
    //         throw new Error("User not found");
    //     }

    //     return true;
    // }
}