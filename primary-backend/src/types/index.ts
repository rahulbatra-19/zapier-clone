import { z } from "zod";

export const SignupSchema = z.object({
  // Make the email field a string, ensure it is a valid email, and then ensure it's long enough
  username: z
    .string()
    .email()
    .min(5, { message: "Username must be at least 5 characters long" }),

  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters long" }),

  name: z
    .string()
    .min(3, { message: "Name must be at least 3 characters long" }),
});

export const SigninSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export const ZapCreateSchema = z.object({
  availableTriggerId: z.string(),
  triggerMetadata: z.any().optional(),
  actions: z.array(
    z.object({
      avilableActionId: z.string(),
      actionMetaData: z.any().optional(),
    })
  ),
});
