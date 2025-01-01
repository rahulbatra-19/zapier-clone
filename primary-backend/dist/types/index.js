"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZapCreateSchema = exports.SigninSchema = exports.SignupSchema = void 0;
const zod_1 = require("zod");
exports.SignupSchema = zod_1.z.object({
    // Make the email field a string, ensure it is a valid email, and then ensure it's long enough
    username: zod_1.z
        .string()
        .email()
        .min(5, { message: "Username must be at least 5 characters long" }),
    password: zod_1.z
        .string()
        .min(6, { message: "Password must be at least 6 characters long" }),
    name: zod_1.z
        .string()
        .min(3, { message: "Name must be at least 3 characters long" }),
});
exports.SigninSchema = zod_1.z.object({
    username: zod_1.z.string(),
    password: zod_1.z.string(),
});
exports.ZapCreateSchema = zod_1.z.object({
    availableTriggerId: zod_1.z.string(),
    triggerMetadata: zod_1.z.any().optional(),
    actions: zod_1.z.array(zod_1.z.object({
        avilableActionId: zod_1.z.string(),
        actionMetaData: zod_1.z.any().optional(),
    })),
});
