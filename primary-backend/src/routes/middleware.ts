import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { JWT_PASSWORD } from "../config";
export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const token = req.headers.authorization as unknown as string;

    if (!token) {
      throw new Error();
    }
    const payload = jwt.verify(token, JWT_PASSWORD);
    if (payload) {
      // @ts-ignore
      req.id = payload.id;
      next();
    }
  } catch (err) {
    return res.status(403).json({ message: "You are not logged in " });
    // next();
  }
}
