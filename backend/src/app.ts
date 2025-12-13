import express from 'express'
import type { Request,Response } from 'express'
import cors from 'cors'
import AuthRouter from './routes/authRoute'
import MessageRouter from './routes/messageRoute'
import dotenv from 'dotenv'
import { conn } from './config/dbConfig'
import cookieParser from "cookie-parser"
import "./types/express"

const app = express()
dotenv.config()

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true} //object
))
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth", AuthRouter)
app.use("/api/message", MessageRouter)

app.get("/", (req:Request, res:Response)=>{
    res.send("Server is running")
})

conn()

const PORT = process.env.PORT
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})






































//ts is a development lang, NOT runtime lang
//Node only understands JS. Node cannot run .ts files