import { Response } from "express";

export class baseController {

    ok(res, data, message = "Success") {
        return res.status(200).json({
            success: true,
            message,
            data
        });
    }

    created(res, data, message = "Created") {
        return res.status(201).json({
            success: true,
            message,
            data
        });
    }

    badRequest(res, message = "Bad Request") {
        return res.status(400).json({
            success: false,
            message
        });
    }

    serverError(res, error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
