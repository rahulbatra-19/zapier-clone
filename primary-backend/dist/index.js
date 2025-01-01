"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const userRouter_1 = require("./routes/userRouter");
const zapRouter_1 = require("./routes/zapRouter");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, cors_1.default)());
app.use((req, res, next) => {
    console.log(`Received request for: ${req.method} ${req.url}`);
    console.log(req.body);
    next();
});
app.use("/api/v1/user", userRouter_1.userRouter);
app.use("/api/v1/zap", zapRouter_1.zapRouter);
app.get("/api/v1/", (req, res) => {
    console.log("hola");
    res.send("hola");
});
app.listen(8080, () => {
    console.log("app is running on localhost 8080");
});
