import { Router } from "express";
import { authMiddleware } from "./middleware";
import { ZapCreateSchema } from "../types";
import { prismaclient } from "../db";
import { parse } from "dotenv";

const router = Router();

// @ts-ignore
router.post("/", authMiddleware, async (req, res) => {
  // @ts-ignore
  const userId = req.id;
  const body = req.body;
  const parsedData = ZapCreateSchema.safeParse(body);
  if (!parsedData.success) {
    return res
      .status(411)
      .json({ message: "Incorrect form of data received!" });
  }
  const zapId = await prismaclient.$transaction(async (tx) => {
    const zap = await tx.zap.create({
      data: {
        triggerId: "",
        actions: {
          create: parsedData.data.actions.map((x, index) => ({
            actionId: x.avilableActionId,
            sortingOrder: index,
          })),
        },
        userId: parseInt(userId),
      },
    });

    const trigger = await tx.trigger.create({
      data: {
        triggerId: parsedData.data.availableTriggerId,
        zapId: zap.id,
      },
    });
    await tx.zap.update({
      where: {
        id: zap.id,
      },
      data: {
        triggerId: trigger.id,
      },
    });
    return zap.id;
  });
  return res.json({ zapId });
});
// @ts-ignore

router.get("/", authMiddleware, async (req, res) => {
  // @ts-ignore
  const id = req.id;
  const zaps = await prismaclient.zap.findMany({
    where: {
      userId: parseInt(id),
    },
    select: {
      actions: {
        include: {
          type: true,
        },
      },
      trigger: {
        include: {
          type: true,
        },
      },
    },
  });
  if (zaps.length === 0) {
    return res.json({ message: "No Zaps found!!" });
  } else {
    return res.json({ zaps });
  }
});
// @ts-ignore

router.get("/:zapId", authMiddleware, async (req, res) => {
  // @ts-ignore
  const id = req.id;
  const zapId = req.params.zapId;
  const zap = await prismaclient.zap.findMany({
    where: {
      userId: parseInt(id),
      id: zapId,
    },
    select: {
      actions: {
        include: {
          type: true,
        },
      },
      trigger: {
        include: {
          type: true,
        },
      },
    },
  });
  if (!zap) {
    return res.json({ message: "No Zap found!!" });
  } else {
    return res.json({ zap });
  }
});

export const zapRouter = router;
