import express from 'express'
import type { Request,Response } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config() //imp to load before routes
import AuthRouter from './routes/authRoute'
import MessageRouter from './routes/messageRoute'
import { conn } from './config/dbConfig'
import cookieParser from "cookie-parser"
import "./types/express"
import {app,server} from "./lib/socket"



app.use(cors({
    origin:"http://localhost:5173",
    credentials:true} //object
))
app.use(express.json({limit:"10mb"}))
app.use(express.urlencoded({limit: "10mb", extended:true}))
app.use(cookieParser())
app.use("/api/auth", AuthRouter)
app.use("/api/message", MessageRouter)

app.get("/", (req:Request, res:Response)=>{
    res.send("Server is running")
})

conn()

const PORT = process.env.PORT
server.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
})






































//ts is a development lang, NOT runtime lang
//Node only understands JS. Node cannot run .ts files