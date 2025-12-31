
import { useEffect } from "react";
import {Route, Routes, Navigate} from "react-router-dom"
import Home from "././pages/Home"
import Setting from "./pages/Setting";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Navbar from "./components/Navbar"
import { useAuthStore } from "./store/useAuthStore";
import { Loader } from "lucide-react";
import {Toaster} from "react-hot-toast"

function App() {

  const {checkAuth, authUser, isCheckingAuth, onlineUsers} = useAuthStore() 
  useEffect(()=>{
    checkAuth()
  },[checkAuth])
  if (isCheckingAuth) return (
    <div className="flex justify-center items-center h-screen">
      <Loader className="animate-spin size-10"/>
    </div>
  )
//  console.log("authUser value:", authUser);
// console.log("authUser type:", typeof authUser);
console.log(onlineUsers)


  return (
    <div className=" `bg-gradient-to-br` from-gray-900 to-black min-h-screen">
        <Navbar/>
        <Routes>
          {/* protected routes */}
          <Route path="/" element={authUser ? <Home/> : <Navigate to="/login"/>}/>
          <Route path="/sign-up" element={!authUser ? <Signup/> :<Navigate to="/"/> }/>
          <Route path="/login" element={!authUser ? <Login/> : <Navigate to="/"/> }/>
          <Route path="/setting" element={authUser ? <Setting/> : <Navigate to="/login"/>}/>
          <Route path="/profile" element={authUser ?<Profile/>: <Navigate to="/login"/>}/>
        </Routes>
        <Toaster />
    </div>
  )
}

export default App
