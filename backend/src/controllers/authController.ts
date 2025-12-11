import type { Request,Response } from "express"
import bcrypt from 'bcryptjs'
import User from "../models/userModel"
import { generateToken } from "../lib/utils"
import cloudinary from "../config/cloudConfig"

export const signup=async (req:Request,res:Response)=>{
    const {email,fullName,password,profilePic} = req.body;
    try{
        if (!fullName || !email || !password) {
            return res.status(404).json({message:"Minimum length of password should be 6"})
        }
        if (password.length < 6){
            return res.status(404).json({message:"Minimum length of password should be 6"})
        }
        const user = await User.findOne({email})
        if (user){
            return res.status(200).json({message:"Email already exists!"})
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password,salt)

        const newUser = new User({
            email,
            fullName,
            password:hashedPassword
        })
        if (newUser){
            generateToken(newUser._id.toString(), res)
            await newUser.save();
            res.status(200).json({_id:newUser._id,
                fullName:newUser.fullName,
                email:newUser.email,
                profilePic:newUser.profilePic
            })
        }else{
            res.send(400).send({message:"Invalid user data"})
            console.log("Failed to create new user!")
        }

    }catch(error){
        console.log("Cannot destructure : ",(error as Error).message);
        res.status(500).json({message:"Internal Server Error"})
    }
}

export const login= async(req:Request,res:Response)=>{
    const {email,password} = req.body;
    try{
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({message:"Invalid credentials"})
        }
        const isPassword = await bcrypt.compare(password, user.password)
        if(!isPassword){
            //alert("Incorrect password.Please enter correct passord!")
            return res.status(400).json({message:"Invalid password"})
        }
        generateToken(user._id.toString(), res)
        res.status(200).json({_id:user._id,
                fullName:user.fullName,
                email:user.email,
                profilePic:user.profilePic
            })
    }catch(error){
        console.log("Cannot login : ",(error as Error).message);
        res.status(500).json({message:"Internal server error"})
    }
}

export const logout=(req:Request,res:Response)=>{
    try{
        res.cookie("jwt","",{
            maxAge:0
        })
        res.status(200).json({message:"Logged out successfully"})
    }catch(error){
        console.log("Error while logging out : ",(error as Error).message);
        res.status(500).json({message:"Internal server error"})
    }
}

export const updateProfile=async(req:Request,res:Response)=>{
    try{
        const {profilePic} = req.body;
        const userId = req.user._id
        if (!profilePic){
            return res.status(400).json({message:"Profile pic required"})
        }
        const uploadResponse = await cloudinary.uploader.upload(profilePic)
        const updatedUser = await User.findByIdAndUpdate(userId, {profilePic:uploadResponse.secure_url},{ new:true})

        res.status(200).json({message:"Updated profilePic"})
    }catch(error){
        console.log("Error uploading profilepic : ", (error as Error).message)
        res.status(500).json({message:"Internal server error"})
    }
}

export const checkAuth=async(req:Request,res:Response)=>{
    try{
        res.send(200).json(req.user)
    }catch(error){
        console.log("User not authenticated ", (error as Error).message)
        res.status(500).json({message:"Internal server error"})
    }
}