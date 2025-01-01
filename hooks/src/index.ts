import express from "express";
import { PrismaClient } from "@prisma/client";
const app = express();
const client = new PrismaClient();

// pasword logic
app.post("/hooks/catch/:userId/:zapId", async (req, res) => {
  const { userId, zapId } = req.params;
  const body = req.body;

  // store in db a new trigger
  await client.$transaction(async (tx) => {
    const run = await tx.zapRun.create({
      data: {
        zapId: zapId,
        metaData: body,
      },
    });
    await tx.zapRunOutbox.create({
      data: {
        zapRunId: run.id,
      },
    });
  });

  // push it on to a queue (kafka/redis)

  console.log(`[catch] ${userId} ${zapId}`);
  res.json({ message: "Webhook recieved" });
});

app.listen(3000, () => {
  console.log("app started ");
});
