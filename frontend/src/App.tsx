import axios from "axios"
import { useEffect } from "react";
import {Route, Routes} from "react-router-dom"
import Home from "././pages/Home"
import Navbar from "./components/Navbar"
function App() {

  useEffect(()=>{
    axios.get("http://localhost:8080/")
    .then((data)=>console.log(data))
    .catch((Error)=>console.log(Error));
  },[])
  
 
  return (
    <>
        <Navbar/>
        <Routes>
          <Route path="/home" element={<Home/>}/>
        </Routes>
    </>
  )
}

export default App
