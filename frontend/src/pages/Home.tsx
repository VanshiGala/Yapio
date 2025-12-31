
import {ChatContainer} from "../components/ChatContainer";
import Sidebar from "../components/Sidebar";
function Home() {
 

return (
    <div className="h-screen bg-gray-900 flex">
      <Sidebar />
      <ChatContainer />
    </div>
);
}

export default Home;