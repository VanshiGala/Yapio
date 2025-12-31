import { create } from "zustand"; //create global store
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { AxiosError } from "axios";
import {io, Socket} from "socket.io-client"

const BASE_URL = "http://localhost:8080" //backend server where socket.io is running

//represents authenticated user object returned by backend
interface User {
  _id: string;
  email: string;
  fullName: string;
  profilePic:string;
}

//defines global authStore var
interface AuthState {
  authUser: User | null; //logged-in user data
  isCheckingAuth: boolean;
  isSigningUp: boolean;
  isLoggingIn: boolean;
  isUpdatingProfile: boolean;
  onlineUsers: string[]; //array of online user IDs
  socket:Socket | null, //WebSocket conn instance
  

  checkAuth: () => Promise<void>;
  signup: (data: any) => Promise<void>;
  login: (data: any) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data:any)=>Promise<void>;
  connectSocket:()=>void;
  disconnectSocket:()=>void;
}

export const useAuthStore = create<AuthState>((set,get) => ({ //set->update ; get->read current state
  authUser: null, //initial state
  isCheckingAuth: true,
  isSigningUp: false,
  isLoggingIn: false,
  isUpdatingProfile: false,
  onlineUsers:[],
  socket:null,
  

  //check if user has valid session on app startup
  checkAuth: async () => {
    try {
      const res = await axiosInstance.get("/auth/check"); //verification -> backend call
      set({ authUser: res.data });//store user data
      get().connectSocket(); //start real-time socket conn
    } catch (error: any) {
      if (error.response?.status === 401) {
        set({ authUser: null }); //not authenticated
      } else {
        console.error("Auth check failed:", error);
      }
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  signup: async (data: any) => {
    set({ isSigningUp: true });
    try {
      const res = await axiosInstance.post("/auth/signup", data);
      set({ authUser: res.data });
      toast.success("Account created successfully");
      get().connectSocket(); //start WebSocket
    } catch (error) {
      const axiosError = error as AxiosError<{ message: string }>;
      toast.error(axiosError.response?.data?.message || "Something went wrong");
      console.log("Error : ", error);
    } finally {
      set({ isSigningUp: false });
    }
  },

  logout: async () => {
    try {
      await axiosInstance.post("/auth/logout"); //clear server session
      set({ authUser: null }); //clear local state
      toast.success("Logged out successfully");
      get().disconnectSocket(); //close WebSocket
    } catch (error) {
      console.log("Error in logging out : ", error);
      toast.error("Cannot logout");
    }
  },

  login: async (data: any) => {
    set({ isLoggingIn: true });
    try {
      const res = await axiosInstance.post("/auth/login", data);
      set({ authUser: res.data });
      toast.success("LoggedIn successfully");
      get().connectSocket();
    } catch (error) {
      const axiosError = error as AxiosError<{ message: string }>;
      toast.error(axiosError.response?.data?.message || "Login failed");
    } finally {
      set({ isLoggingIn: false });
    }
  },

  updateProfile : async(data:any)=>{
    set({isUpdatingProfile : true});
    try {
      const res = await axiosInstance.put("/auth/update-profile", data);
      set({authUser: res.data}); //update user data with new info
      toast.success("Profile updated successfully!")
    } catch (error) {
      console.log("Error in update profile : ",error)
      toast.error("Could not update profile")
    }finally{
      set({isUpdatingProfile:false})
    }
  },

  //reat-time connection 
  connectSocket:()=>{
    const {authUser} = get()
    if(!authUser || get().socket?.connected) return; //prevents conn w/o logging
    const socket = io(BASE_URL, { //create socket conn to backend
      query:{
        userId:authUser._id
      } //send userId to backend for tracking online status
    });
    socket.connect();
    set({socket:socket}); //update socket state
    socket.on("getOnlineUsers",(userIds)=>{ //receive live list of online users
      set({onlineUsers:userIds}) //update list of online users
    })
  },

  disconnectSocket:()=>{
    if(get().socket?.connected) get().socket?.disconnect();
  }
}));


//defines global authentication state manager