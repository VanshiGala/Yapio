import { useChatStore } from "../store/useChatStore";
import { useEffect, useState, useRef } from "react";
import icon from "/icon.jpg";
import { MessageCircle, X, Image } from "lucide-react";
import toast from "react-hot-toast";


export const ChatContainer = () => {
  const {
    messages,
    getMessages,
    isMessagesLoading,
    selectedUser,
    setSelectedUser,
    subscribeToMessages,
    unsubscribeFromMessage
  } = useChatStore();
  const [text, setText] = useState("");
  const [imagePrev, setImagePrev] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { sendMessage } = useChatStore();

  const handleImageChange = (e: any) => {
    const file = e.target.files[0];
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file!");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePrev(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePrev(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSendMessage = async (e: any) => {
    e.preventDefault();
    if (!text.trim() && !imagePrev) return;
    try {
      await sendMessage({
        text: text.trim(),
        image: imagePrev,
      });
      setText("");
      setImagePrev(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      console.log("Failed to semd message : ", error);
    }
  };

  useEffect(() => {
    if (selectedUser) {
      getMessages(selectedUser._id);
      subscribeToMessages();
      return ()=>unsubscribeFromMessage()
    }
  }, [selectedUser, getMessages,subscribeToMessages,unsubscribeFromMessage]);

  if (isMessagesLoading)
    return (
      <div className="text-white flex-1 flex flex-col overflow-auto">
        Loding
      </div>
    );

  return (
    <div className="flex-1 flex flex-col ">
      {selectedUser ? (
        <>
          <div className="bg-gray-800 border-b border-gray-700 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img
                src={selectedUser.profilePic || icon}
                alt={selectedUser.fullName}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h3 className="text-white font-semibold">
                  {selectedUser.fullName}
                </h3>
                <p className="text-sm text-gray-400">
                  {selectedUser.isOnline ? "Online" : "Offline"}
                </p>
              </div>
            </div>
            <button
              className="text-gray-400 hover:text-white cursor-pointer"
              onClick={() => setSelectedUser(null)}
            >
              <X />
            </button>
          </div>

          <div className="flex-1 p-6 overflow-y-auto">
            {/* Your messages will go here */}
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
              {messages.map((msg: any) => {
                const isMe = msg.senderId !== selectedUser._id;

                return (
                  <div
                    key={msg._id}
                    className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] px-4 py-2 rounded-lg text-sm ${
                        isMe
                          ? "bg-blue-600 text-white rounded-br-none"
                          : "bg-gray-700 text-white rounded-bl-none"
                      }`}
                    >
                      {/* Image */}
                      {msg.image && (
                        <img
                          src={msg.image}
                          alt="sent"
                          className="mb-2 max-h-60 rounded-md"
                        />
                      )}

                     
                      {msg.text && <p>{msg.text}</p>}

                      
                      <p className="text-[10px] text-gray-300 mt-1 text-right">
                        {new Date(msg.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {imagePrev && (
            <div className="relative mb-3 w-fit">
              <img
                src={imagePrev}
                alt="preview"
                className="max-h-40 rounded-lg border border-gray-600"
              />
              <button
                onClick={removeImage}
                className="absolute -top-2 -right-2 bg-black rounded-full p-1 text-white hover:bg-red-600"
              >
                <X size={14} />
              </button>
            </div>
          )}
          <div className="p-4 bg-gray-800 border-t border-gray-700">
            <form onSubmit={handleSendMessage} className="">
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Type a message..."
                  onChange={(e) => setText(e.target.value)}
                  value={text}
                  className="flex-1 px-4 py-3 bg-gray-700 text-white rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  ref={fileInputRef}
                  className="hidden"
                />
                <button
                  type="button"
                  className={`hidden sm:flex btn btn-circle cursor-pointer ${
                    imagePrev ? "text-emerald-500" : "text-zinc-400"
                  }`}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Image size={40} />
                </button>
                <button className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
                  Send
                </button>
              </div>
            </form>
          </div>
        </>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
          <MessageCircle className="w-24 h-24 mb-8 opacity-30" />
          <h1 className="text-3xl font-bold text-white mb-4">
            Welcome to Yapio
          </h1>
          <p className="text-xl">Select a conversation to start messaging</p>
        </div>
      )}
    </div>
  );
};
