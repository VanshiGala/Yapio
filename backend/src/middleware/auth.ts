import jwt from "jsonwebtoken"
import User from "../models/userModel"
import type { NextFunction, Request,Response } from "express"

interface JwtPayload {
  userId: string;
}

export const protectRoute=async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const token = req.cookies.jwt;
        if(!token){
            return res.status(401).json({message:"Unauthorised token - No token provided"})
        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET!) as JwtPayload
        if(!decoded?.userId){
            return res.status(401).json({message:"Unauthorised - Invalid provided"})
        }

        const user = await User.findOne({_id:decoded.userId}).select("-password")
        if(!user){
            return res.status(404).json({message:"User not found"})
            return
        }
        req.user = user
        next()
      
    }catch(error){
        console.log("Error :" ,(error as Error).message);
        return res.status(401).json({ message: "Unauthorized - Token failed" });
    }
}









//When you write declare global { … } inside auth.ts → the file is compiled → the declaration is seen → req.user exists.
//When you put the exact same code in src/types/express.d.ts or root express.d.ts → ts-node completely ignores the file 
//during execution because it only loads files that are imported somewhere. .d.ts files are never imported → they are skipped → the augmentation never happens → TS2339.
//This is not a TypeScript bug. This is a ts-node being lazy with type-only files in commonjs mode.

