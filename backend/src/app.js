import express from 'express'
import cookieParser from 'cookie-parser'

const app = express()

app.use(express.json()) // Middleware to parse JSON bodies from incoming requests
app.use(cookieParser()) // Middleware to parse cookies from incoming requests


// require all the routes
import authRouter from './routes/auth.routes.js'



// using all the routes here
app.use("/api/auth", authRouter)


export default app