import { Router } from "express";
import authController from "../controller/auth.controller.js";

const authRouter = Router();

/**
 * @route POST /api/auth/register
 * @description Route to handle user registration.
 * @access public
 */
authRouter.post('/register', authController.registerUserController)

export default authRouter