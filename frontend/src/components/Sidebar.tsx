import { Search } from "lucide-react";
import { useChatStore } from "../store/useChatStore";
import { useEffect } from "react";
import {useAuthStore} from "../store/useAuthStore"
import icon from "/icon.jpg"

export default function Sidebar() {
    const { selectedUser, users,getUsers, setSelectedUser,isUsersLoading} = useChatStore();

    const {onlineUsers} = useAuthStore();
    useEffect(()=>{
        getUsers();
    },[getUsers])

    if (isUsersLoading) return <p>Loading</p>
  return (
    <div className="h-screen bg-gray-900 flex">
      <div className="w-70 bg-gray-800 border-r border-gray-700 flex flex-col">
        {/* Sidebar Header */}
        <div className="p-4">
          <h2 className="text-xl font-semibold text-white">Messages</h2>
          <div className="mt-4 relative mb-4">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400 " />
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full pl-10 pr-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
              <div className="flex-1 overflow-y-auto">
                {users.length === 0 ? (
                  <p className="text-center text-gray-500 mt-10">No conversations yet</p>
                ) : (
                  users.map((user: any) => (
                    <div
                      key={user._id}
                      onClick={() => useChatStore.getState().setSelectedUser(user)}
                      className={`flex items-center gap-4 p-4 hover:bg-gray-700 cursor-pointer transition ${
                        selectedUser?._id === user.id ? " border-l-4 border-blue-500" : ""
                      }`}
                    >
                      <div className="relative">
                        <img
                          src={user.profilePic || icon}
                          alt={user.fullName}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        {user.isOnline && (
                          <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-800"></span>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-medium">{user.fullName}</h3>
                        <p className="text-sm text-gray-400 truncate">
                          {user.lastMessage || "Start a conversation"}
                        </p>
                      </div>
                      {user.unreadCount > 0 && (
                        <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                          {user.unreadCount}
                        </span>
                      )}
                    </div>
                  ))
                )}
              </div>
        </div>
      </div>
    </div>
  );
}
