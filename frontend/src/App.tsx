import axios from "axios"
import { useEffect } from "react";

function App() {

  useEffect(()=>{
    axios.get("http://localhost:8080/")
    .then((data)=>console.log(data))
    .catch((Error)=>console.log(Error));
  },[])
  
 
  return (
    <>
      <h1>Hello from frontend</h1>
    </>
  )
}

export default App
