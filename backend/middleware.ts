import type { Request, Response, NextFunction } from "express";
// @ts-expect-error jsonwebtoken is installed without its type declarations.
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "./config";

export const middleware = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization as string;

    try {
        const { id } = jwt.verify(token, JWT_SECRET) as { id?: string };
        if (!id) {
            throw new Error("Incorrect id found");
        }

        req.id = id;
        next()
    } catch(e) {
        res.status(403).json({
            message: "Incorrect auth header"
        })
    }
}