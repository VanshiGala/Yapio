import express from 'express'
import type { Request,Response } from 'express'
import cors from 'cors'

const app = express()

app.use(cors())
app.get("/", (req:Request, res:Response)=>{
    res.send("Server is running")
})

app.listen(8080, ()=>{
    console.log("Server is running on port 8080")
})