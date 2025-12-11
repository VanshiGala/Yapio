import { Schema, model } from "mongoose";
import mongoose from "mongoose";

// export interface IMessage extends Document {
//   senderId: Types.ObjectId;
//   receiverId: Types.ObjectId;
//   text?: string;
//   image?: string;
//   createdAt: Date;
//   updatedAt: Date;
// }

const MessageScheme = new Schema({
    senderId: {
        type: mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User"
    },
    receiverId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User"
    },
    text:{
        type:String,
    },
    image:{
        type:String
    }
},{timestamps:true})

const Message = mongoose.model("Message", MessageScheme)

export default Message