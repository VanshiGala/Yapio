import {create} from "zustand";
import toast from "react-hot-toast";
import {axiosInstance} from "../lib/axios";
import { AxiosError } from "axios";
import { useAuthStore } from "./useAuthStore";

interface Messages {
    id: string;
    content: string; //actual text message
    senderId: string;
    createdAt: string;
}

interface ChatUser {
  isOnline: any;
  _id: string;
  fullName: string;
  profilePic?: string;
}

interface ChatStore {
  messages: Messages[]; //all msg in current chat
  users: ChatUser[]; //list of users to chat with
  selectedUser: ChatUser | null; //currently selected user
  isUsersLoading: boolean;
  isMessagesLoading: boolean;

  subscribeToMessages: () => void; //listen for new msg via socket
  unsubscribeFromMessage: () => void; //stop listening
  getUsers: () => Promise<void>; //fetch all users
  getMessages: (userId: string) => Promise<void>; //fetch msg for user
  sendMessage : (messageData:any)=>Promise<void> //send new msg
  setSelectedUser: (user: ChatUser | null) => void; //select user to chat
}


export const useChatStore= create<ChatStore>((set,get)=>({
    messages:[],
    users:[],
    selectedUser:null,
    isUsersLoading:false,
    isMessagesLoading:false,

    //fetch list of users to chat with
    getUsers:async() =>{
        set({isUsersLoading:true}); //start loading
        try {
            const res = await axiosInstance.get("/message/users") //API call
            set({users:res.data}) //store fetched user
        } catch (error) {
            const axiosError = error as AxiosError<{ message: string }>;
            toast.error(axiosError.response?.data?.message || "Login failed");
        }finally{
            set({isUsersLoading:false})
        }
    },

    //load chat history with specific user
    getMessages:async(userId:any) =>{
        set({isMessagesLoading:true});
        try {
            const res = await axiosInstance.get(`/message/${userId}`) //get chat history with particular user
            set({messages:res.data}) //store msg in data
        } catch (error) {
            const axiosError = error as AxiosError<{ message: string }>;
            toast.error(axiosError.response?.data?.message || "Login failed");
        }finally{
            set({isMessagesLoading:false})
        }
    },

    //send new msg and add it to local state
    sendMessage:async(messageData)=>{
        const {selectedUser, messages} = get(); //get current state
        try {
            const res = await axiosInstance.post(`/message/send/${selectedUser?._id}`, messageData);
            set({messages:[...messages, res.data]}) //add new msg to existing msgs
        } catch (error) {
            const axiosError = error as AxiosError<{ message: string }>;
            toast.error(axiosError.response?.data?.message || "Message failed");
        }
    },

    setSelectedUser: (user) => set({ selectedUser: user }),

    //REAL-TIME FEATURES
    //enable real-time msg via WebSocket
    subscribeToMessages:()=>{
        const {selectedUser}= get()
        if (!selectedUser) return; //need a selected user to listen
        const {socket} = useAuthStore.getState(); //get socket from authStore
        if (!socket) return;
        //listen for "newMessage" event
        socket.on("newMessage", (message: Messages) => {
            set({messages: [...get().messages, message]}) //add new msg
        })
    },

    unsubscribeFromMessage:()=>{
        const {socket} = useAuthStore.getState();
        socket?.off("newMessage") //remove event listener
    }
}))