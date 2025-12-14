import {Router} from "express";
import userController from "../controllers/user-controller.js";
import authMiddleware from "../middleware/auth-middleware.js";
import {validateMiddleware} from "../middleware/validate-middleware.js";
import {registrationSchema} from "../validations/user-validation.js";

const userRouter = new Router();

userRouter.post("/registration",
  validateMiddleware(registrationSchema),
  userController.registration);

userRouter.post("/activate/:link", userController.activate);

userRouter.get("", authMiddleware, userController.getUsers);

export default userRouter;
