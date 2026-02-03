import express from "express";
import { signup, signin, verifyAccount } from "./user.controller.js";
import { checkEmail } from "../../Middleware/checkEmail.js";
import { hashPass } from "../../Middleware/hashPass.js";
import { validationMiddleware } from "../../Middleware/validationMiddleware.js";

const userRouter = express.Router();

userRouter.post("/signup", validationMiddleware, checkEmail, hashPass, signup);

userRouter.post("/signin", checkEmail, signin);

userRouter.get("/verify/:email", verifyAccount);

export default userRouter;
