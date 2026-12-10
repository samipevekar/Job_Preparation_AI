import express from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors'

const app = express()


app.use(express.json()) // Middleware to parse JSON bodies from incoming requests
app.use(cookieParser()) // Middleware to parse cookies from incoming requests
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))                     // Middleware to handle cors errors


// require all the routes
import authRouter from './routes/auth.routes.js'
import interviewRouter from './routes/interview.routes.js'



// using all the routes here
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)


export default app