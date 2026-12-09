import { Router } from "express";
import authController from "../controller/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const authRouter = Router();

/**
 * @route POST /api/auth/register
 * @description Route to handle user registration.
 * @access Public
 */
authRouter.post("/register", authController.registerUserController);

/**
 * @route POST /api/auth/lgoin
 * @description Route to handle user login.
 * @access Public
 */
authRouter.post("/login", authController.loginUserController);

/**
 * @route GET /api/auth/logout
 * @description Route to handle user logout.
 * @access Public
 */
authRouter.get("/logout", authController.logoutUserController);

/**
 * @route GET /api/auth/get-me
 * @description Route to get the current logged-in user's information.
 * @access Private
 */
authRouter.get("/get-me", authMiddleware.authUser, authController.getMeController);

export default authRouter;
