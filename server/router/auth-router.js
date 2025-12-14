import {Router} from "express";
import authController from "../controllers/auth-controller.js";
import {validateMiddleware} from "../middleware/validate-middleware.js";
import {registrationSchema} from "../validations/user-validation.js";

const authRouter = new Router();

authRouter.post("/registration",
  validateMiddleware(registrationSchema),
  authController.registration);

authRouter.post("/login",
  authController.login);

authRouter.post("/logout",
  authController.logout);

authRouter.get("/refresh",
  authController.refresh);

export default authRouter;
