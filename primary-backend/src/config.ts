import { Secret } from "jsonwebtoken";

export const JWT_PASSWORD: Secret = process.env.JWT_PASSWORD || "1234random";
