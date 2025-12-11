import type { Request,Response } from "express"
import User from "../models/userModel"
import Message from "../models/messageModel"
import cloudinary from "../config/cloudConfig"

export const getUsersForSideBar = async(req:Request, res:Response)=>{
    try{
        const loggedUser = req.user._id
        const filteredUsers = await User.find({_id: {$ne:loggedUser}}).select("-password")
        return res.status(200).json(filteredUsers)
    }catch(error){
        console.log("Error in finding user : ",(error as Error).message)
        res.status(500).json({message:"Internal server error"})
    }
}

export const getMessages = async(req:Request, res:Response)=>{
    try{
        const {id:userToChatId} = req.params
        const myId = req.user._id
        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: userToChatId },
                { senderId: userToChatId, receiverId: myId }
            ]
        } as Record<string, unknown>)
        return res.status(200).json(messages)
    }catch(error){
        console.log("Error in finding user : ",(error as Error).message)
        res.status(500).json({message:"Internal server error"})
    }
}

export const sendMessage = async(req:Request, res:Response)=>{
    try {
        const {image,text} = req.body
        const {id:receiverId} = req.params
        const senderId = req.user._id

        let imageUrl;
        if (!image){
            const uploadResponse = await cloudinary.uploader.upload(image);
            imageUrl = uploadResponse.secure_url
        }

        const newMessage = new Message({
            senderId,
            receiverId,
            text,
            image: imageUrl
        })

        await newMessage.save()

        res.status(201).json(newMessage)
    } catch (error) {
         console.log("Error in sending message : ",(error as Error).message)
        res.status(500).json({message:"Internal server error"})
    }
}