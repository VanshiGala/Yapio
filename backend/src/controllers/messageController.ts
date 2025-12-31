import type { Request, Response } from "express";
import User from "../models/userModel";
import Message from "../models/messageModel";
import cloudinary from "../config/cloudConfig";
import { getReceiverSocketId, io } from "../lib/socket";

//fetch all user except logged-in one
export const getUsersForSideBar = async (req: Request, res: Response) => {
  try {
    const loggedUser = req.user._id; //from auth middleware
    const filteredUsers = await User.find({ _id: { $ne: loggedUser } }).select(
      "-password" //remove pass field for security
    );
    return res.status(200).json(filteredUsers); //used by frontend to populate
  } catch (error) {
    console.log("Error in finding user : ", (error as Error).message);
    res.status(500).json({ message: "Internal server error" });
  }
};

//fetch all conversation
export const getMessages = async (req: Request, res: Response) => {
  try {
    const { id: userToChatId } = req.params; //selected user
    const myId = req.user._id; //logged-in user
    const messages = await Message.find({
      $or: [ //give msg where they are sent to logged-in user or sent by logged-in user
        { senderId: myId, receiverId: userToChatId },
        { senderId: userToChatId, receiverId: myId },
      ],
    } as Record<string, unknown>);
    return res.status(200).json(messages);
  } catch (error) {
    console.log("Error in finding user : ", (error as Error).message);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const sendMessage = async (req: Request, res: Response) => {
  try {
    const { image, text } = req.body; //Base64 string
    const { id: receiverId } = req.params;
    const senderId = req.user._id;

    if (!receiverId) {
      return res.status(400).json({ message: "Receiver ID is required" });
    }

    let imageUrl;
    if (image) {
      // const uploadResponse = await cloudinary.uploader.upload(image);
      // imageUrl = uploadResponse.secure_url
      const uploadResponse = await cloudinary.uploader.upload(image, {
        resource_type: "image",
      });

      imageUrl = uploadResponse.secure_url;
    }

    const newMessage = new Message({
      senderId,
      receiverId,
      text,
      image: imageUrl,
    });

    await newMessage.save();

    //send msg instantly if online or hv connection
    const recieverSocketId = getReceiverSocketId(receiverId);
    if (recieverSocketId){
        io.to(recieverSocketId).emit("newMessage", newMessage);
    }
    res.status(201).json(newMessage);
  } catch (error) {
    console.log("Error in sending message : ", (error as Error).message);
    res.status(500).json({ message: "Internal server error" });
  }
};
