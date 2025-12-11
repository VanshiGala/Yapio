import express, {Router} from "express";
import { protectRoute } from "../middleware/auth";
import { getMessages, getUsersForSideBar, sendMessage } from "../controllers/messageController";

const MessageRoute = Router()

MessageRoute.get("/users",protectRoute,getUsersForSideBar)

MessageRoute.get("/:id",protectRoute,getMessages)

MessageRoute.post("/send/:id",protectRoute,sendMessage)

export default MessageRoute