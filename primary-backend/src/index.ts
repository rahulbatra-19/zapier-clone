import express from "express";
import cors from "cors";
import { userRouter } from "./routes/userRouter";
import { zapRouter } from "./routes/zapRouter";
const app = express();
app.use(express.json());
app.use(cors());
app.use((req, res, next) => {
  console.log(`Received request for: ${req.method} ${req.url}`);
  console.log(req.body);
  next();
});

app.use("/api/v1/user", userRouter);
app.use("/api/v1/zap", zapRouter);
app.get("/api/v1/", (req, res) => {
  console.log("hola");
  res.send("hola");
});
app.listen(8080, () => {
  console.log("app is running on localhost 8080");
});
