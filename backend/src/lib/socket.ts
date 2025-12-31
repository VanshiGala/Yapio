import {Server} from "socket.io"
import http from "http"
import express from "express"

const app = express();
const server = http.createServer(app);

//allow frontend to connect
const io = new Server(server,{
    cors:{
        origin:["http://localhost:5173"]
    }
})

//IMP for real-time messaging
const userSocketMap: Record<string, string> = {};

//returns the active socketID if user is online
export function getReceiverSocketId(userId: string): string | undefined {
    return userSocketMap[userId]
};

//handle new connection
io.on("connection", (socket)=>{
    //console.log("A user connected, ",socket.id);
    
    const userId = socket.handshake.query.userId; //userId from frontend during connection
    if (typeof userId !== "string") return; //prevent string[] issue
    if(userId) userSocketMap[userId] = socket.id //register user as online
    io.emit("getOnlineUsers",Object.keys(userSocketMap)); //broadcast online user to all client

    socket.on("disconnect", ()=>{
        console.log("A user disconnected, ",socket.id);
        delete userSocketMap[userId];
        io.emit("getOnlineUsers",Object.keys(userSocketMap));
    })
})
export {io, app, server}

//this file handles real-time user presence and msg routing