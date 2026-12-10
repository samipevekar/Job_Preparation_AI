import express from 'express'
import authMiddleware from '../middlewares/auth.middleware.js'
import interviewController from '../controller/interview.controller.js'
import upload from '../middlewares/file.middleware.js'

const interviewRouter = express.Router()


/**
 * @route POST /api/interview
 * @description generate new interview report on the basis of user self description, resume, and job description 
 * @access Private
 */

interviewRouter.post("/", authMiddleware.authUser, upload.single("resume"), interviewController.generateInterviewReportController)


export default interviewRouter