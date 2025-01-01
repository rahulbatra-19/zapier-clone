import { Request, Response, Router } from "express";
import { authMiddleware } from "./middleware";
import { SigninSchema, SignupSchema } from "../types";
import { prismaclient } from "../db";
import jwt from "jsonwebtoken";
import { JWT_PASSWORD } from "../config";

const router = Router();
// @ts-ignore
router.post("/signup", async (req, res) => {
  const body = req.body;
  console.log("hola", body);

  const parsedData = SignupSchema.safeParse(body);
  console.log({ parsedData });
  if (!parsedData.success) {
    return res.status(411).json({ message: "wrong credentials received" });
  }
  const userExists = await prismaclient.user.findFirst({
    where: {
      email: parsedData.data.username,
    },
  });
  if (userExists) {
    return res.status(403).json({ message: "User already exists!" });
  }
  await prismaclient.user.create({
    data: {
      email: parsedData.data.username,
      name: parsedData.data.name,
      password: parsedData.data.password,
    },
  });

  // await sendEmail()
  return res.json({
    message: "Please verufy your account!",
  });
});
// @ts-ignore

router.post("/signin", async (req, res) => {
  const body = req.body;
  const parsedData = SigninSchema.safeParse(body);
  if (!parsedData.success) {
    return res.status(411).json({ message: "wrong credentials received" });
  }
  const userExists = await prismaclient.user.findFirst({
    where: {
      email: parsedData.data.username,
    },
  });
  if (!userExists) {
    return res
      .status(403)
      .json({ message: "User doesn't exists please create an account first!" });
  }
  if (userExists.password !== parsedData.data.password) {
    return res.status(403).json({
      message: "Credentials are incorrect!!",
    });
  }
  const token = jwt.sign(
    {
      id: userExists.id,
    },
    JWT_PASSWORD
  );

  res.json({
    token: token,
  });
});
// @ts-ignore

router.get("/", authMiddleware, async (req, res) => {
  // TODO : fix the type
  // @ts-ignore
  const id = req.id;
  const user = await prismaclient.user.findFirst({
    where: {
      id: id,
    },
    select: {
      name: true,
      email: true,
    },
  });
  return res.json({ user });
});

export const userRouter = router;
