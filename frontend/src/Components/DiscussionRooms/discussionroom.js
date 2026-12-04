
import React, { useState, useEffect, useRef } from "react";
import { Typography } from "@mui/material";
import { AttachFile } from "@mui/icons-material";
import io from "socket.io-client";

const SOCKET_URL = "http://localhost:8080";

const socket = io(SOCKET_URL, {
  autoConnect: true,
});

const DiscussionRooms = () => {
  const [rooms] = useState([
    {
      name: "AI & Machine Learning",
      image:
        "https://media.istockphoto.com/id/1824739537/photo/ai-chatbot-block-blue-concepts.webp?a=1&b=1&s=612x612&w=0&k=20&c=CAgPYii0_qP8yEWre63J4lguZzVxsdTS4W1LnTE5hvM=",
    },
    {
      name: "Web Development",
      image:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60",
    },
    {
      name: "Data Science",
      image:
        "https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?w=800&auto=format&fit=crop&q=60",
    },
  ]);

  const [currentRoom, setCurrentRoom] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(socket.connected);

  const currentRoomRef = useRef("");

  // Socket connection and listeners
  useEffect(() => {
    const handleConnect = () => {
      console.log("Discussion socket connected:", socket.id);
      setIsConnected(true);

      // Rejoin selected room after reconnection
      if (currentRoomRef.current) {
        socket.emit("join_room", currentRoomRef.current);
        console.log("Rejoined discussion room:", currentRoomRef.current);
      }
    };

    const handleDisconnect = () => {
      console.log("Discussion socket disconnected");
      setIsConnected(false);
    };

    const handleConnectError = (error) => {
      console.error("Discussion socket error:", error.message);
      setIsConnected(false);
    };

    const handleReceiveMessage = (data) => {
      console.log("Discussion message received:", data);

      if (data.room === currentRoomRef.current) {
        setMessages((prev) => [...prev, data]);
      }
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("connect_error", handleConnectError);
    socket.on("receive_message", handleReceiveMessage);

    if (socket.connected) {
      handleConnect();
    }

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("connect_error", handleConnectError);
      socket.off("receive_message", handleReceiveMessage);

      // Do not disconnect the shared socket here.
    };
  }, []);

  // Join discussion room
  const joinRoom = (room) => {
    const roomName = room.name;

    currentRoomRef.current = roomName;

    setCurrentRoom(roomName);
    setMessages([]);
    setMessage("");
    setFile(null);

    console.log("Selected discussion room:", roomName);

    if (socket.connected) {
      socket.emit("join_room", roomName);
      console.log("Joined discussion room:", roomName);
    } else {
      console.log("Socket not connected. Room will be joined after connection.");
    }
  };

  // Send message
  const sendMessage = () => {
    if (!message.trim() && !file) return;

    if (!currentRoomRef.current) {
      console.error("Please select a discussion room");
      return;
    }

    if (!socket.connected) {
      console.error("Socket is not connected");
      return;
    }

    if (file) {
      console.warn(
        "File sharing requires backend upload and a publicly accessible file URL. File was not sent."
      );
      alert("File sharing is not configured yet. Please send a text message.");
      return;
    }

    const messageData = {
      room: currentRoomRef.current,
      author: localStorage.getItem("name") || "Anonymous",
      senderId: localStorage.getItem("crUserId"),
      text: message.trim(),
      time: new Date().toLocaleTimeString(),
    };

    console.log("Sending discussion message:", messageData);

    socket.emit("send_message", messageData);

    setMessage("");
  };

  return (
    <div className="p-8 bg-[#F4F1EA] rounded-lg shadow-xl max-w-2xl mx-auto">

      <Typography
        variant="h4"
        className="text-center font-extrabold text-[#0B1220] mb-4 pb-4"
      >
        Discussion Rooms
      </Typography>

      <Typography
        variant="caption"
        className="block text-center mb-4"
      >
        {isConnected
          ? "🟢 Connected to discussion server"
          : "🔴 Connecting to discussion server..."}
      </Typography>

      {/* Room Selection */}
      <div className="mb-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {rooms.map((room, index) => (
          <div
            key={index}
            onClick={() => joinRoom(room)}
            className={`flex items-center justify-center p-6 bg-white rounded-lg shadow-lg cursor-pointer hover:bg-orange-50/60 hover:border-orange-700 transition-transform duration-200 ease-in-out ${
              currentRoom === room.name
                ? "border-4 border-orange-700 transform scale-105"
                : "border border-gray-200"
            }`}
          >
            <img
              src={room.image}
              alt={room.name}
              className="w-16 h-16 rounded-full object-cover mr-4"
            />

            <span className="font-semibold text-gray-800">
              {room.name}
            </span>
          </div>
        ))}
      </div>

      {/* Chat Interface */}
      {currentRoom && (
        <div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Room: {currentRoom}
          </h3>

          <div className="bg-[#F4F1EA] p-6 rounded-lg mb-4 h-64 overflow-y-scroll border border-gray-300">

            {messages.length > 0 ? (
              messages.map((msg, index) => (
                <div key={index} className="mb-2">
                  {msg.text && (
                    <p className="text-gray-700 break-words">
                      <strong className="text-orange-700">
                        {msg.author || "Anonymous"}
                      </strong>

                      <span className="text-xs text-gray-500">
                        {" "} [{msg.time}]
                      </span>

                      <span className="ml-2">
                        {msg.text}
                      </span>
                    </p>
                  )}
                </div>
              ))
            ) : (
              <Typography
                variant="body1"
                className="text-gray-500 text-center"
              >
                No messages yet. Start the conversation!
              </Typography>
            )}
          </div>

          {/* Message Input */}
          <div className="flex space-x-2 items-center">

            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
              placeholder="Type a message..."
              className="flex-grow px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
            />

            <label
              htmlFor="file-upload"
              className="cursor-pointer text-gray-500 hover:text-orange-700"
            >
              <AttachFile className="text-red-600/50" />

              <input
                type="file"
                id="file-upload"
                onChange={(e) =>
                  setFile(e.target.files?.[0] || null)
                }
                style={{ display: "none" }}
              />
            </label>

            <button
              onClick={sendMessage}
              disabled={!isConnected || (!message.trim() && !file)}
              className="bg-[#0B1220] hover:bg-orange-700 disabled:opacity-50 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
            >
              Send
            </button>

          </div>

          {file && (
            <Typography variant="caption" className="block mt-2">
              Selected file: {file.name}
            </Typography>
          )}
        </div>
      )}
    </div>
  );
};

export default DiscussionRooms;
